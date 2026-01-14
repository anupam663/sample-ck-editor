class S3UploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then((file) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve({
            default: reader.result,
          });
        };
        reader.onerror = (error) => reject(error);
        reader.onabort = () => reject();
        reader.readAsDataURL(file);
      });
    });
  }

  abort() {
    // Handle upload cancellation
  }
}

export default function CustomUploadAdapterPlugin(editor) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
    return new S3UploadAdapter(loader);
  };
}
