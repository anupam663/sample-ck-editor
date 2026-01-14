import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Bold,
  Essentials,
  Italic,
  Paragraph,
  Undo,
  Heading,
  Link,
  List,
  Image,
  ImageResize,
  ImageToolbar,
  ImageCaption,
  ImageStyle,
  ImageUpload,
  Table,
  TableToolbar,
  TableProperties,
  TableCellProperties,
  BlockQuote,
  MediaEmbed,
  Alignment,
  FontColor,
  FontBackgroundColor,
  FontFamily,
  FontSize,
  Highlight,
} from "ckeditor5";
import "ckeditor5/ckeditor5.css";
import CustomUploadAdapterPlugin from "../utils/uploadAdapter";

export default function CustomEditor({
  value,
  onChange,
  placeholder = "Start typing...",
}) {
  const editorConfig = {
    licenseKey: "GPL",
    plugins: [
      Bold,
      Italic,
      Paragraph,
      Essentials,
      Undo,
      Heading,
      Link,
      List,
      Image,
      ImageResize,
      ImageToolbar,
      ImageCaption,
      ImageStyle,
      ImageUpload,
      Table,
      TableToolbar,
      TableProperties,
      TableCellProperties,
      BlockQuote,
      MediaEmbed,
      Alignment,
      FontColor,
      FontBackgroundColor,
      FontFamily,
      FontSize,
      Highlight,
    ],
    toolbar: [
      "undo",
      "redo",
      "|",
      "heading",
      "|",
      "bold",
      "italic",
      "link",
      "|",
      "bulletedList",
      "numberedList",
      "|",
      "insertImage",
      "insertTable",
      "blockQuote",
      "mediaEmbed",
      "|",
      "alignment",
      "|",
      "fontSize",
      "fontFamily",
      "fontColor",
      "fontBackgroundColor",
      "highlight",
    ],
    image: {
      insert: {
        type: "auto",
      },
      toolbar: [
        "imageStyle:inline",
        "imageStyle:block",
        "imageStyle:side",
        "|",
        "toggleImageCaption",
        "imageTextAlternative",
      ],
    },
    table: {
      contentToolbar: [
        "tableColumn",
        "tableRow",
        "mergeTableCells",
        "tableProperties",
        "tableCellProperties",
      ],
    },
    placeholder: placeholder,
    extraPlugins: [CustomUploadAdapterPlugin],
  };

  return (
    <CKEditor
      editor={ClassicEditor}
      data={value}
      config={editorConfig}
      onChange={(event, editor) => {
        const data = editor.getData();
        onChange(data);
      }}
    />
  );
}
