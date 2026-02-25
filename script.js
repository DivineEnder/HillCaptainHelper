function $(id){return document.getElementById(id)}

function parseTextarea(text){
  return text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
}

function parseCSV(content){
  // simple CSV parser: take first column of each non-empty row
  return content.split(/\r?\n/).map(r=>r.split(/,|;/)[0].trim()).filter(Boolean)
}

function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]
  }
  return arr
}

function distribute(people, runs){
  const out = Array.from({length:runs},()=>[])
  for(let i=0;i<people.length;i++){
    out[i%runs].push(people[i])
  }
  return out
}

function assignmentsToCSV(date, groups, leadPerRun){
  const rows = [['Date','Run','Person','Role']]
  groups.forEach((group, idx)=>{
    group.forEach((p,i)=>{
      const role = leadPerRun && i===0 ? 'Lead' : 'Sweeper'
      rows.push([date || '', String(idx+1), p, role])
    })
  })
  return rows.map(r=>r.map(cell=>`"${String(cell).replace(/"/g,'""')}"`).join(',')).join('\n')
}

function download(filename, text){
  const blob=new Blob([text],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url)
}

function readFileAsText(file){
  return new Promise((res,rej)=>{
    const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsText(file)
  })
}

async function getPeople(){
  const file = $('file').files[0]
  if(file){
    const text = await readFileAsText(file)
    return parseCSV(text)
  }
  return parseTextarea($('people').value)
}

function renderPreview(groups, date, leadPerRun){
  const lines=[]
  groups.forEach((g,i)=>{
    lines.push(`Run ${i+1}:`)
    g.forEach((p,idx)=>{
      const role = leadPerRun && idx===0 ? 'Lead' : 'Sweeper'
      lines.push(`  - ${p} (${role})`)
    })
    lines.push('')
  })
  $('previewArea').textContent = lines.join('\n')
}

async function generate(){
  const people = await getPeople()
  if(people.length===0){alert('No people provided');return}
  const runs = Math.max(1, parseInt($('runs').value||'1',10))
  shuffle(people)
  const groups = distribute(people, runs)
  const date = $('date').value
  const leadPerRun = $('leadPerRun').checked
  const csv = assignmentsToCSV(date, groups, leadPerRun)
  const fname = `sweep_assignments_${date||'unspecified'}.csv`
  download(fname,csv)
}

async function preview(){
  const people = await getPeople()
  if(people.length===0){$('previewArea').textContent='No people provided';return}
  shuffle(people)
  const runs = Math.max(1, parseInt($('runs').value||'1',10))
  const groups = distribute(people, runs)
  renderPreview(groups, $('date').value, $('leadPerRun').checked)
}

document.addEventListener('DOMContentLoaded',()=>{
  $('generate').addEventListener('click',generate)
  $('preview').addEventListener('click',preview)
  $('file').addEventListener('change',()=>{
    // if user picks a file, clear textarea
    if($('file').files.length>0){$('people').value=''}
  })
})
