import { avatarStore } from "./avatarStore";
import type { SpeechRequest } from "./model";

let model: string | undefined = undefined;

export async function speechWithIrodoriTTS({ text, state, config }: SpeechRequest) {
  const waitingPath = config.avatar.waiting.path;
  const speakingPath = config.avatar.states.find((state_: any) => state_.key === state)?.path ?? waitingPath;

  const baseURL = config.tts.irodoritts.baseURL.replace(/\/+$/, "");

  // サーバーが現在受け付けているモデルIDを取得
  if (model === undefined) {
    const healthResponse = await fetch(`${baseURL}/health`);
    if (!healthResponse.ok) {
      throw new Error("failed to get irodori-tts server status");
    }
    const health = await healthResponse.json();
    model = health.model?.id ?? "irodori-tts";
  }

  // 音声合成
  let voice = config.tts.irodoritts.voice.trim();
  if (voice === "") {
    voice = "none";
  }
  let voiceCaption = config.tts.irodoritts.voiceCaption.trim();
  if (voiceCaption === "") {
    voiceCaption = undefined;
  }
  let styleCaption = config.tts.irodoritts.caption.trim();
  if (styleCaption === "") {
    styleCaption = undefined;
  }
  const body = config.tts.irodoritts.useReferenceVoice ? ({
    model,
    input: text,
    voice: voice,
    response_format: "wav",
    speed: config.tts.irodoritts.rate,
    irodori: {
      style_caption: styleCaption,
      seed: config.tts.irodoritts.seed,
    },
  }) : ({
    model,
    input: text,
    voice: "none",
    response_format: "wav",
    speed: config.tts.irodoritts.rate,
    irodori: {
      voice_caption: voiceCaption,
      style_caption: styleCaption,
      seed: config.tts.irodoritts.seed,
    },
  });
  const response = await fetch(`${baseURL}/v1/audio/speech`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`irodori-tts synthesis failed: ${error}`);
  }

  // 音声再生
  const blob = await response.blob();
  const audioURL = URL.createObjectURL(blob);
  const audio = new Audio(audioURL);

  audio.volume = config.tts.irodoritts.volume;

  try {
    avatarStore.publish({
      path: speakingPath,
      mirror: config.avatar.mirror,
      animation: config.avatar.animation,
    });

    await new Promise<void>((resolve, reject) => {
      audio.addEventListener("ended", () => resolve(), { once: true });
      audio.addEventListener("error", () => reject(new Error("failed to play irodori-tts audio")), { once: true });

      audio.play().catch(reject);
    });
  } finally {
    avatarStore.publish({
      path: waitingPath,
      mirror: config.avatar.mirror,
      animation: config.avatar.animation,
    });

    URL.revokeObjectURL(audioURL);
  }
}
