export type Model = {
  name: string;
  description: string;
  status: string;
  huggingface: string;
};

export const models: Model[] = [
  {
    name: "Qwen4-35B-A3B Mixed GGUF",
    description: "a standalone, text-only mixed-precision GGUF, compressed from 113 GB to 33 GB and tuned to run on smaller hardware.",
    status: "released",
    huggingface: "https://huggingface.co/sijirama/Qwen4-35B-A3B-Mixed-GGUF",
  },
  {
    name: "naija-asr-nano",
    description: "an experimental speech checkpoint fine-tuned for Yoruba, Hausa, Igbo, and Nigerian Pidgin.",
    status: "research",
    huggingface: "https://huggingface.co/sijirama/naija-asr-nano",
  },
];
