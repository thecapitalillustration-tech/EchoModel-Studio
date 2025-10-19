export interface ModelGenerationParams {
  gender: string;
  ethnicity: string;
  age: string;
  expression: string;
  hairStyle: string;
  makeupStyle: string;
}

export interface EchoModel {
  id: string;
  name: string;
  params: ModelGenerationParams;
  avatarBase64: string;
}

export interface GeneratedImage {
  id: string;
  url: string; // base64 data URL
  prompt: string;
}

export interface Campaign {
  id: string;
  model: EchoModel;
  productImage: string; // base64 data URL
  productCategory: string;
  generatedImages: GeneratedImage[];
  createdAt: string;
}
