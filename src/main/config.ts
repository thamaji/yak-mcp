import { app } from "electron";
import path from "node:path";

export type Config = {
  mcp: {
    host: string;
    port: number;
    restAPI: boolean;
  };
  tts: {
    provider: string;
    maxQueueWaitTime: number;
    webSpeechAPI: {
      lang: string;
      volume: number;
      pitch: number;
      rate: number;
    };
    voicevox: {
      baseURL: string;
      speakerID: number;
      volume: number;
      pitch: number;
      rate: number;
    };
    irodoritts: {
      baseURL: string,
      useReferenceVoice: boolean,
      voice: string, // reference voice id
      voiceCaption: string,
      caption: string, // style caption
      seed: number,
      volume: number,
      rate: number,
    },
  };
  avatar: {
    mirror: boolean;
    animation: string;
    opacity: number;
    ignoreMouseEvents: boolean;
    waiting: {
      path: string;
    };
    states: {
      key: string;
      description: string;
      path: string;
    }[];
  };
};

export const DefaultConfig: Config = {
  mcp: {
    host: "0.0.0.0",
    port: 39442,
    restAPI: false,
  },
  tts: {
    provider: "webSpeechAPI",
    maxQueueWaitTime: 15 * 1000,
    webSpeechAPI: {
      lang: "ja-JP",
      volume: 1.0,
      pitch: 1.0,
      rate: 1.0,
    },
    voicevox: {
      baseURL: "http://localhost:50021",
      speakerID: 1,
      volume: 1.0,
      pitch: 0,
      rate: 1.0,
    },
    irodoritts: {
      baseURL: "http://localhost:8088",
      useReferenceVoice: false,
      voice: "none",
      voiceCaption: "落ち着いた低めの女性の声。",
      caption: "丁寧で穏やかな話し方。",
      seed: 100,
      volume: 1.0,
      rate: 1.0,
    },
  },
  avatar: {
    mirror: false,
    animation: "sway",
    opacity: 1.0,
    ignoreMouseEvents: false,
    waiting: {
      path: path.join(app.getAppPath(), "resources", "waiting.gif"),
    },
    states: [
      {
        key: "neutral",
        description: "neutral, normal, emotionless",
        path: path.join(app.getAppPath(), "resources", "talking.gif"),
      },
      {
        key: "happy",
        description: "happy, rejoicing",
        path: path.join(app.getAppPath(), "resources", "happy.gif"),
      },
      {
        key: "crying",
        description: "crying, sad",
        path: path.join(app.getAppPath(), "resources", "crying.gif"),
      },
      {
        key: "worried",
        description: "worried, difficult",
        path: path.join(app.getAppPath(), "resources", "worried.gif"),
      },
      {
        key: "troubled",
        description: "troubled, concerned",
        path: path.join(app.getAppPath(), "resources", "troubled.gif"),
      },
    ],
  },
};
