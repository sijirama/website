export type Model = {
  name: string;
  description: string;
  status: string;
  huggingface: string;
};

export const models: Model[] = [
  {
    name: "Qwen4-35B-A3B Mixed GGUF",
    description: "a compact mixed-precision GGUF for smaller hardware.",
    status: "released",
    huggingface: "https://huggingface.co/sijirama/Qwen4-35B-A3B-Mixed-GGUF",
  },
  {
    name: "naija-asr-nano",
    description: "experimental speech recognition for four Nigerian languages.",
    status: "research",
    huggingface: "https://huggingface.co/sijirama/naija-asr-nano",
  },
];
