async function login(){
  const name = document.getElementById('username').value.trim();
  const country = document.getElementById('country').value;
  const phone = prompt('Enter your phone number, Blood:') || '';
  if(!name) return alert('Enter your name, Blood!');
  currentUser = { name, country, mode: currentMode, room: currentRoom };

  // SAVE TO YOUR REAL SERVER - data/users.json
  try{
    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ name, phone, county: country })
    });
    const data = await res.json();
    console.log('Signed up:', data);
  }catch(e){ console.log('Local signup, server busy', e); }

  localStorage.setItem('shackUser', JSON.stringify(currentUser));
  document.getElementById('loginCard').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  socket.emit('join', currentUser);
  loadNearby(); loadGroups();
}// AUTO LOGIN + LIVE
window.addEventListener('load', ()=>{
  const saved = localStorage.getItem('shackUser');
  if(saved){
    currentUser = JSON.parse(saved);
    document.getElementById('username').value = currentUser.name;
    document.getElementById('country').value = currentUser.country;
    document.getElementById('loginCard').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    socket.emit('join', currentUser);
  }
});
function openLive(){
  showTab('live', null);
}