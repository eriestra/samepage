const dialog=document.querySelector('#player')
const video=dialog.querySelector('video')
for (const button of document.querySelectorAll('[data-go]')) {
  button.addEventListener('click',()=>{
    dialog.showModal()
    video.currentTime=Number(button.dataset.go)
    video.play().catch(()=>{})
  })
}
dialog.querySelector('.close').addEventListener('click',()=>dialog.close())
dialog.addEventListener('close',()=>video.pause())
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect()
  if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) dialog.close()
})
function rememberLink(){
  const link=document.querySelector('#language')
  link.hash=location.hash
}
window.addEventListener('hashchange',rememberLink)
rememberLink()

