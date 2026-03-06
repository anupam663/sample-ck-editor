import { useRef } from "react";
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
  Underline,
  Strikethrough,
  Subscript,
  Superscript,
  Code,
  FindAndReplace,
  Indent,
  IndentBlock,
  HorizontalLine,
  SpecialCharacters,
  SpecialCharactersEssentials,
  RemoveFormat,
  SourceEditing,
  PageBreak,
  WordCount,
} from "ckeditor5";
import "ckeditor5/ckeditor5.css";
import CustomUploadAdapterPlugin from "../utils/uploadAdapter";

export default function CustomEditor({
  value,
  onChange,
  onReady,
  placeholder = "Start typing...",
}) {
  const editorConfig = {
    licenseKey: "GPL",
    plugins: [
      Bold,
      Italic,
      Underline,
      Strikethrough,
      Subscript,
      Superscript,
      Code,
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
      FindAndReplace,
      Indent,
      IndentBlock,
      HorizontalLine,
      SpecialCharacters,
      SpecialCharactersEssentials,
      RemoveFormat,
      SourceEditing,
      PageBreak,
      WordCount,
    ],
    toolbar: [
      "undo",
      "redo",
      "|",
      "sourceEditing",
      "findAndReplace",
      "|",
      "heading",
      "|",
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "subscript",
      "superscript",
      "code",
      "removeFormat",
      "|",
      "fontFamily",
      "fontSize",
      "fontColor",
      "fontBackgroundColor",
      "highlight",
      "|",
      "alignment",
      "|",
      "bulletedList",
      "numberedList",
      "outdent",
      "indent",
      "|",
      "link",
      "insertImage",
      "insertTable",
      "blockQuote",
      "mediaEmbed",
      "horizontalLine",
      "pageBreak",
      "specialCharacters",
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
      onReady={(editor) => {
        if (onReady) {
          onReady(editor);
        }
      }}
      onChange={(event, editor) => {
        const data = editor.getData();
        onChange(data);
      }}
    />
  );
}
