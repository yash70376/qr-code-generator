const inputBox=document.getElementById("input");
const sizeSelect=document.getElementById("size");
const generateButton=document.getElementById("generate");
const downloadButton=document.getElementById("download");
const qrImage=document.getElementById("qrimage");
const placeholder=document.getElementById("placeholder");
const loading=document.getElementById("loading");
const message=document.getElementById("message");
const charCount=document.getElementById("char-count");
let qrObjectUrl="";

function showMessage(text,type=""){
  message.textContent=text;
  message.className=type? `message ${type}`:"message";
}
function updateCharacterCount(){
  charCount.textContent=`${inputBox.value.length} / 1200`;
}
function generateQR(){
  const text=inputBox.value.trim();
  if(!text){
    showMessage("Please enter some text or a URL.","error");
    inputBox.focus();
    return;
  }
  const size=sizeSelect.value;
  const params=new URLSearchParams({size:`${size}x${size}`,data:text});
  const imageUrl=`https://api.qrserver.com/v1/create-qr-code/?${params.toString()}`;
  generateButton.disabled=true;
  generateButton.textContent="Generating...";
  placeholder.hidden=true;
  qrImage.hidden=true;
  loading.hidden=false;
  downloadButton.disabled=true;
  showMessage("");
  const image=new Image();
  image.onload=async()=>{
    try{
      const response=await fetch(imageUrl);
      if(!response.ok) throw new Error("Unable to load QR image.");
      const blob=await response.blob();
      if(qrObjectUrl) URL.revokeObjectURL(qrObjectUrl);
      qrObjectUrl=URL.createObjectURL(blob);
      qrImage.src=qrObjectUrl;
      qrImage.hidden=false;
      loading.hidden=true;
      downloadButton.disabled=false;
      showMessage("QR code generated successfully.","success");
    }catch(error){
      console.error(error);
      loading.hidden=true;
      placeholder.hidden=false;
      showMessage("Something went wrong. Please try again.","error");
    }finally{
      generateButton.disabled=false;
      generateButton.textContent="Generate QR Code";
    }
  };
  image.onerror=()=>{
    loading.hidden=true;
    placeholder.hidden=false;
    generateButton.disabled=false;
    generateButton.textContent="Generate QR Code";
    showMessage("Unable to generate QR code. Check your internet connection.","error");
  };
  image.src=imageUrl;
}
function downloadQR(){
  if(!qrObjectUrl){
    showMessage("Please generate a QR code first.","error");
    return;
  }
  const link=document.createElement("a");
  link.href=qrObjectUrl;
  link.download="qr-code.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
  showMessage("QR code download started.","success");
}
generateButton.addEventListener("click",generateQR);
downloadButton.addEventListener("click",downloadQR);
document.getElementById("clear-input").addEventListener("click",()=>{
  inputBox.value="";
  updateCharacterCount();
  showMessage("");
  inputBox.focus();
});
inputBox.addEventListener("input",()=>{
  updateCharacterCount();
  if(message.classList.contains("error")) showMessage("");
});
inputBox.addEventListener("keydown",event=>{
  if(event.key==="Enter") generateQR();
});
updateCharacterCount();