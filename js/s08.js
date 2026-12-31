
(()=>{
 const dlg=document.getElementById('kokNotesDialog'),ta=document.getElementById('kokNotesText'),status=document.getElementById('kokNotesStatus'),key='kok-personal-notes-v19';
 let draft='',available=true;try{draft=localStorage.getItem(key)||'';}catch(e){available=false;}
 window.kokReadNotes61=()=>dlg.open?ta.value:draft;
 window.kokWriteNotes81=value=>{if(typeof value!=='string')throw Error('Invalid notes');localStorage.setItem(key,value);draft=value;ta.value=value;available=true;status.textContent='Οι σημειώσεις εισήχθησαν.';};

 document.getElementById('kokExportNotes61').addEventListener('click',()=>kokExportPersonal61('notes'));
 function save(){draft=ta.value;try{localStorage.setItem(key,draft);available=true;status.textContent='Αποθηκεύτηκαν στη συσκευή.';}catch(e){available=false;status.textContent='Η αποθήκευση δεν επιτρέπεται ή ο χώρος είναι γεμάτος. Αντέγραψε τις σημειώσεις πριν κλείσεις το αρχείο.';}}
 function close(){save();dlg.close();}
 document.getElementById('kokNotesBtn').addEventListener('click',()=>{ta.value=draft;status.textContent=available?'Αυτόματη αποθήκευση στη συσκευή.':'Η μόνιμη αποθήκευση δεν είναι διαθέσιμη.';if(!dlg.open)dlg.showModal();});
 ta.addEventListener('input',save);document.getElementById('kokNotesClose').addEventListener('click',close);document.getElementById('kokNotesDone').addEventListener('click',close);dlg.addEventListener('cancel',e=>{e.preventDefault();close();});addEventListener('pagehide',()=>{if(dlg.open)save();});
})();
