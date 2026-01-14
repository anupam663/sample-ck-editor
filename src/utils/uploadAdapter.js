class S3UploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then((file) => {
      return new Promise((resolve, reject) => {
        const formData = new FormData();
        formData.append("file", file);
        console.log("file", file);
        console.log(formData);
        Object.entries(formData).forEach(([key, value]) => {
          console.log(key, value);
        });
        // Replace with your backend API endpoint
        // fetch("http://localhost:3000/api/upload", {
        //   method: "POST",
        //   body: formData,
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem("token")}`, // If needed
        //   },
        // })
        //   .then((response) => response.json())
        //   .then((result) => {
        //     resolve({
        //       default: result.imageUrl, // S3 URL from your backend
        //     });
        //   })
        //   .catch((error) => {
        //     console.error("Upload error:", error);
        //     reject(error);
        //   });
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
