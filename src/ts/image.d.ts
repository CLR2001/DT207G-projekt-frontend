declare module '*&as=metadata' {
  interface ImageSource {
    src: string;
    width: number;
    height: number;
    format: string;
  }

  const value: ImageSource[];
  export default value;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}
declare module '*.jpeg' {
  const content: string;
  export default content;
}
declare module '*.png' {
  const content: string;
  export default content;
}