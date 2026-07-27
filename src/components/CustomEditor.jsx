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
  CKFinder,
  CKFinderUploadAdapter,
  FileRepository,
} from "ckeditor5";
import "ckeditor5/ckeditor5.css";
// import CustomUploadAdapterPlugin from "../utils/uploadAdapter"; // Replaced by CKFinder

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
      CKFinder,
      CKFinderUploadAdapter,
      FileRepository,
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
      "insertImage",
      "|",
      "alignment",
      "|",
      "bulletedList",
      "numberedList",
      "outdent",
      "indent",
      "|",
      "link",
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
      styles: [
        "alignLeft",
        "alignCenter",
        "alignRight",
      ],
      toolbar: [
        "imageStyle:alignLeft",
        "imageStyle:alignCenter",
        "imageStyle:alignRight",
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
    ckfinder: {
      // Demo connector URL for CKFinder
      uploadUrl:
        "http://13.235.113.179/core/connector/php/connector.php?command=QuickUpload&type=Images&responseType=json",
    },
    // extraPlugins: [CustomUploadAdapterPlugin],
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
