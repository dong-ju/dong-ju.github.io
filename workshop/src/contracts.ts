export type Language="ko"|"en";
export interface Camera {az:number;el:number}
export interface Model {steps:number;camera:Camera;stepCameras?:Camera[];presentation?:{kind:string;focus:string;view:string;fixed:string;target:string}[];labels:string[][];scene:(step:number,phase:number,options?:Camera)=>string;audit?:()=>unknown;contactAudit?:()=>unknown;layerAudit?:()=>unknown;thicknessEstimate?:()=>unknown}
export interface Recipe {id:string;category:string;group?:string;ko:string;en:string;level:number;status:string;engineOnly?:boolean;goalKo?:string;goalEn?:string;materialsKo?:string;materialsEn?:string;functionNote?:string;functionNoteEn?:string;print?:string}
export interface Progress {step:number;completed:boolean;updated:number}
