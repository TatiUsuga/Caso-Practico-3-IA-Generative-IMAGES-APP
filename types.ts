export enum AspectRatio {
  Square = "1:1",
  Portrait = "9:16",
  Landscape = "16:9",
  Standard = "4:3",
  Wide = "3:4"
}

export enum ImageResolution {
  Res1K = "1K",
  Res2K = "2K",
  Res4K = "4K"
}

export interface ProjectContext {
  client: string;
  industry: string;
  targetAudience: string;
  visualStyle: string;
}

export interface CommunicationGoal {
  message: string;
  emotion: string;
  action: string;
}

export interface CreativeDirection {
  elements: string;
  composition: string;
  lighting: string;
}

export interface TechnicalSpecs {
  aspectRatio: AspectRatio;
  resolution: ImageResolution; // Only for Pro model
  format: string;
}

export interface EthicsConstraints {
  restrictions: string;
  sensitiveContent: boolean;
}

export interface PromptData {
  context: ProjectContext;
  goal: CommunicationGoal;
  direction: CreativeDirection;
  technical: TechnicalSpecs;
  ethics: EthicsConstraints;
  useProModel: boolean;
}

export interface GeneratedImage {
  id: string;
  url: string;
  promptUsed: string;
  timestamp: number;
  model: string;
  aspectRatio: string;
}