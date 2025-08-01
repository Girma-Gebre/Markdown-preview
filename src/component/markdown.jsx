import React, { Component } from "react";
import "./markDown.css";
import ReactMarkdown from "react-markdown"; // this is to enable markDown
import remarkGfm from 'remark-gfm'; // this is for table format for markdown...
import {FaEdit} from "react-icons/fa" // font awesome icon for editor
import { FaEye } from "react-icons/fa"; // font awesome icon for editor
import remarkExternalLinks from "remark-external-links" // enable to navigate the url in new browser when the link clicked


const markdownText = `# Welcome to my React Markdown Previewer!

## This is a sub-heading...
### And here's some other cool stuff:

Heres some code, \`<div></div>\`, between 2 backticks.

\`\`\`
// this is multi-line code:

function anotherExample(firstLine, lastLine) {
  if (firstLine == \'\`\`\`\' && lastLine == \'\`\`\`\') {
    return multiLineCode;
  }
}
\`\`\`

You can also make text **bold**... whoa!
Or _italic_.
Or... wait for it... **_both!_**
And feel free to go crazy ~~crossing stuff out~~.

There's also telegram [Link](https://t.me/girmagebrey), and
> Block Quotes!

And if you want to get really crazy, even tables:

Wild Header | Crazy Header | Another Header?
------------ | ------------- | -------------
Your content can | be here, and it | can be here....
And here. | Okay. | I think we get it.

- And of course there are lists.
  - Some are bulleted.
     - With different indentation levels.
        - That look like this.


1. And there are numbered lists too.
1. Use just 1s if you want!
1. And last but not least, let's not forget embedded images:
#### Contact:
**Email**: [✉️ girmagebre555@gmail.com](mailto:girmagebre555@gmail.com)`;

// class Component 
class MarkDown extends Component{
    constructor(props){
        super(props);
        this.state = {
       inputValue: markdownText,
       isPrevVisisble: true,
       prevButton: "Close preview",
       isEditorVisisble: true,
       editorButton: "Close editor",
         height: "220px"
        }
      
    }
    // handle the text in the textarea and in the inputValue of the state 
    changeHandle = (event)=>{
        this.setState({inputValue: event.target.value})
    }

    editorHandler=()=>{
        // modern state managing 
        this.setState((prevState)=>{
            const closePreview = "Close preview";
            const openPreview =  "Open preview" 
             // object distructing  
            const {isPrevVisisble,prevButton,height} = prevState;
            return {isPrevVisisble: !isPrevVisisble, prevButton: prevButton === closePreview ? openPreview : closePreview, height: height === "220px" ? "100vh" : "220px"}
        })  
    }

    prevHandler=()=>{
        // modern state managing 
        this.setState((prevState)=>{
            const closeEditor = "Close editor";
            const openEditor = "Opend editor"
            // object distructing 
            const {isEditorVisisble, editorButton, height}= prevState;
            return {isEditorVisisble: !isEditorVisisble, editorButton: editorButton === closeEditor ? openEditor : closeEditor}
        })
    }

   print = ()=>{
    // print the page
    // Get contents from multiple elements
    const content = document.getElementById("preview").innerHTML;
    // Combine all contents
    const printContent = `
        <div class="print-container">
            ${content}
        </div>
    `;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Print preview</title>
              <link rel="stylesheet" href="./styles.css">
            </head>
            <body style="text-content: center; font-size: 20px; margin-left: 390px">${printContent}</body>
        </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
   }
   
    render(){
       
        return(
            // markDown container 
    <div className="markdownContainer">

    {/* section of markDown editor  */}
     {this.state.isEditorVisisble &&  
     <div className="editorContainer">
     <div className="editorHeader">
         <FaEdit style={{fontSize: "30px", margin: "20px", color: "blue"}}/>
           <h3>MarkDown Editor</h3>
           <button className="prevButton" onClick={this.editorHandler}>{this.state.prevButton}</button>
     </div>
           <textarea value={this.state.inputValue} onChange={this.changeHandle} name="" id="editor" style={{height: this.state.height}} >
           
           </textarea>
   </div>}

   {/* preview section  */}
  {this.state.isPrevVisisble &&  
  <div className="previewContainer">
       <div className="previewHeader">
        <FaEye style={{fontSize: "30px", margin: "20px", color: "blue"}}/>
           <h3>MarkDown output Preview</h3>
           <button className="prevButton" onClick={this.prevHandler}>{this.state.editorButton}</button> 
              <button className="print" onClick={this.print}>Print preview</button>
       </div>
           <p id="preview"><ReactMarkdown remarkPlugins={[remarkGfm,remarkExternalLinks]} >{this.state.inputValue}</ReactMarkdown></p>
  </div>}
  <p id="author">Prepared by: <em>Girma Gebre</em></p>
</div>
        )
    }
};
export default MarkDown;
