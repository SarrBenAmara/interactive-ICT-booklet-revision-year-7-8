/* Exercise pages – Year 7 & 8 ICT Revision Booklet (Mrs Sarra Ben Amara) */
window.BOOK = (() => {
const sh = (l, t, m) => `<div class="sh" data-m="${m}"><b>${l}</b><span>${t}</span><em>${m} mark${m > 1 ? 's' : ''}</em></div>`;
const esc = s => s.replace(/"/g, '&quot;');
const bl = (a, w, acc) => `<span class="bl" contenteditable spellcheck="false" autocapitalize="off" data-a="${esc(a)}"${acc ? ` data-acc="${esc(acc)}"` : ''}${w ? ` style="min-width:${w}px"` : ''}></span>`;
const opts = (arr) => `<span class="opts">${arr.map(o => o.startsWith('*') ? `<span class="opt" data-ok>${o.slice(1)}</span>` : `<span class="opt">${o}</span>`).join('')}</span>`;
const q = (n, t, rest = '') => `<div class="q"><span class="n">${n}</span><div>${t}${rest}</div></div>`;
const bank = (w) => `<div class="bank"><span>Word bank</span>${w.map(x => `<i>${x}</i>`).join('')}</div>`;
const tick = (cols, rows, cls = '') => `<table class="tt ${cls}"><tr><th></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(([name, ok]) => `<tr><td>${name}</td>${cols.map((c, i) => `<td class="tk"${i === ok ? ' data-ok' : ''}></td>`).join('')}</tr>`).join('')}</table>`;
const tf = (n, t, ok) => q(n, t, opts(ok ? ['*True', 'False'] : ['True', '*False']));
const pseudo = (lines) => `<div class="pseudo">${lines.join('<br>')}</div>`;
const K = w => `<b>${w}</b>`;
const order = (items) => `<div class="order">${items.map(([n, t]) => `<div>${bl(String(n), 54)}${t}</div>`).join('')}</div>`;
const match = (pairs, defs) => `<div class="match">${pairs.map(([w, a]) => `<div><b>${w}</b>${bl(a, 54)}</div>`).join('')}</div><ol class="abc">${defs.map(d => `<li>${d}</li>`).join('')}</ol>`;
const flow = (items) => `<div class="flow">${items.map(([c, t]) => `<span class="fw"><span class="${c}">${t}</span></span>`).join('')}</div>`;

const UNITS = [
/* 1 */ { title: 'Introduction to ICT', short: 'Introduction to ICT', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 4)}
${q(1, '<b>ICT</b> stands for…', opts(['*Information and Communication Technology', 'Internet and Computer Tools']))}
${q(2, 'Raw facts such as numbers, words and images are called…', opts(['information', '*data', 'software']))}
${q(3, 'Data that has been processed and is meaningful is…', opts(['*information', 'a device', 'an input']))}
${q(4, 'Which one is a way to communicate using ICT?', opts(['a printed book', '*a video call', 'a paper map']))}
</div>
<div class="card w1">${sh('B', 'Input, process, store or output?', 4)}
${bank(['input', 'process', 'store', 'output'])}
<div class="cols2">
${q(1, `You type a worksheet: ${bl('input', 120)}`)}
${q(2, `The computer formats it: ${bl('process', 120)}`)}
${q(3, `It is saved on the hard drive: ${bl('store', 120, 'storage|storing')}`)}
${q(4, `It is printed on paper: ${bl('output', 120)}`)}
</div></div>
<div class="card w2">${sh('C', 'Sort each example', 6)}
${tick(['Input', 'Process', 'Store', 'Output'], [['Scanner', 0], ['Editing a photo', 1], ['Cloud storage', 2], ['Speakers', 3], ['Microphone', 0], ['Hard drive', 2]], 'sm')}
</div>
<div class="card w2">${sh('D', 'True or false?', 4)}
${tf(1, 'ICT is only used at school.', 0)}
${tf(2, 'Software tells a device what to do.', 1)}
${tf(3, 'A graph of results is information.', 1)}
${tf(4, 'Email and chat are communication tools.', 1)}
</div>
<div class="card w1">${sh('E', 'Explain', 2)}
${q('', 'Give <b>two</b> reasons why ICT is important in everyday life.')}
<div class="row2"><span>1. ${bl('e.g. helps us learn and work', 360, 'v:ictwhy')}</span><span>2. ${bl('e.g. lets us communicate anywhere', 360, 'v:ictwhy')}</span></div>
</div>` },

/* 2 */ { title: 'Computer Systems', short: 'Computer Systems', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 4)}
${q(1, 'The <b>CPU</b> is…', opts(['*the brain that processes data', 'long-term storage', 'an output device']))}
${q(2, '<b>RAM</b> is…', opts(['*temporary storage for programs in use', 'a printer', 'the operating system']))}
${q(3, 'Which one is <b>system</b> software?', opts(['*Windows', 'Word', 'Chrome']))}
${q(4, 'Which one is <b>application</b> software?', opts(['Linux', '*a web browser', 'macOS']))}
</div>
<div class="card w2">${sh('B', 'Hardware or software?', 6)}
${tick(['Hardware', 'Software'], [['Monitor', 0], ['Windows', 1], ['Keyboard', 0], ['Chrome', 1], ['Printer', 0], ['Word', 1]])}
</div>
<div class="card w2">${sh('C', 'Match each key term', 5)}
${match([['CPU', 'c'], ['RAM', 'd'], ['Storage', 'a'], ['Input device', 'e'], ['Output device', 'b']],
 ['keeps data for a long time', 'shows or produces results', 'processes data and runs instructions', 'temporary storage for data in use', 'used to enter data'])}
</div>
<div class="card w1">${sh('D', 'Fill in the gaps', 3)}
${bank(['hardware', 'software', 'system'])}
${q(1, `A computer system = ${bl('hardware', 150)} + ${bl('software', 150)} working together.`)}
${q(2, `The operating system is an example of ${bl('system', 130)} software.`)}
</div>
<div class="card w1">${sh('E', 'Think about it', 2)}
<div class="row2"><span>One storage device: ${bl('e.g. USB flash drive', 260, 'v:storage')}</span><span>One output device: ${bl('e.g. printer', 220, 'v:output')}</span></div>
</div>` },

/* 3 */ { title: 'The Desktop and File Management', short: 'Desktop & Files', body: `
<div class="card w1">${sh('A', 'Name the desktop component', 5)}
${bank(['Wallpaper', 'Icons', 'Taskbar', 'Start menu', 'Cursor'])}
<div class="cols2">
${q(1, `The background image: ${bl('Wallpaper', 140, 'background')}`)}
${q(2, `Small pictures for files: ${bl('Icons', 120, 'icon')}`)}
${q(3, `Bar showing open programs: ${bl('Taskbar', 120)}`)}
${q(4, `Opens programs and settings: ${bl('Start menu', 140, 'start')}`)}
${q(5, `Arrow that selects items: ${bl('Cursor', 120, 'pointer|mouse pointer|arrow')}`)}
</div></div>
<div class="card w1">${sh('B', 'What type of file is it?', 5)}
${tick(['Document', 'Image', 'Audio', 'Video'], [['report.docx', 0], ['holiday.jpg', 1], ['song.mp3', 2], ['clip.mp4', 3], ['logo.png', 1]], 'sm')}
</div>
<div class="card w1">${sh('C', 'Which task do I need?', 5)}
${bank(['Create', 'Rename', 'Move', 'Copy', 'Delete'])}
<div class="cols2">
${q(1, `A new folder for ICT work: ${bl('Create', 120, 'create a folder|new folder')}`)}
${q(2, `A file called “Untitled”: ${bl('Rename', 120)}`)}
${q(3, `A duplicate of my project: ${bl('Copy', 120)}`)}
${q(4, `A photo in the wrong folder: ${bl('Move', 120)}`)}
${q(5, `An old file I don't need: ${bl('Delete', 120)}`)}
</div></div>
<div class="card w2">${sh('D', 'True or false?', 3)}
${tf(1, 'A folder keeps related files together.', 1)}
${tf(2, 'Deleted files usually go to the Recycle Bin.', 1)}
${tf(3, '<b>Copy</b> removes the file from its first place.', 0)}
</div>
<div class="card w2">${sh('E', 'Explain', 2)}
${q('', 'Give <b>two</b> reasons to organise files into folders.')}
<div class="stack2"><span>1. ${bl('e.g. find files quickly', 330, 'v:reason')}</span><span>2. ${bl('e.g. keep files organised', 330, 'v:reason')}</span></div>
</div>` },

/* 4 */ { title: 'Data Representation', short: 'Data Representation', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 4)}
${q(1, 'The binary system uses the digits…', opts(['*0 and 1', '0 to 9', '1 and 2']))}
${q(2, '1 byte is equal to…', opts(['*8 bits', '4 bits', '1,024 bits']))}
${q(3, '1 KB is equal to…', opts(['*1,024 bytes', '1,000 bits', '8 bytes']))}
${q(4, 'Images are made of small dots called…', opts(['*pixels', 'bytes', 'frames']))}
</div>
<div class="card w1">${sh('B', 'What type of data is it?', 5)}
${tick(['Text', 'Number', 'Image', 'Sound', 'Video'], [['“ICT”', 0], ['-4 or 3.5', 1], ['A photo of a cat', 2], ['A voice recording', 3], ['A movie trailer', 4]], 'sm')}
</div>
<div class="card w2">${sh('C', 'Order from smallest (1) to largest (4)', 4)}
${order([[4, 'Megabyte (MB)'], [1, 'Bit'], [3, 'Kilobyte (KB)'], [2, 'Byte']])}
</div>
<div class="card w2">${sh('D', 'Calculate', 3)}
${q(1, `2 bytes = ${bl('16', 90)} bits`)}
${q(2, `3 KB = ${bl('3072', 110, '3,072|3 072')} bytes`)}
${q(3, `2 MB = ${bl('2048', 110, '2,048|2 048')} KB`)}
<p class="hint">Tip: 1 KB = 1,024 bytes and 1 MB = 1,024 KB.</p>
</div>
<div class="card w1">${sh('E', 'Fill in the gaps', 4)}
${bank(['binary', 'bit', 'byte', 'pixels'])}
<div class="cols2">
${q(1, `Computers store all data in ${bl('binary', 130)}.`)}
${q(2, `A single 0 or 1 is called a ${bl('bit', 100)}.`)}
${q(3, `8 bits make one ${bl('byte', 100)}, enough for one character.`)}
${q(4, `A photo is made of many ${bl('pixels', 120, 'pixel')}.`)}
</div></div>` },

/* 5 */ { title: 'Problem Solving in ICT', short: 'Problem Solving in ICT', body: `
<div class="card w2">${sh('A', 'Order the process (1–5)', 5)}
${order([[4, 'Test the solution'], [1, 'Understand the problem'], [5, 'Improve (if needed)'], [2, 'Plan a solution'], [3, 'Implement the solution']])}
</div>
<div class="card w2">${sh('B', 'Name the tool', 2)}
${bank(['Flowchart', 'Pseudocode'])}
${q(1, `A visual diagram that shows the steps of a solution: ${bl('Flowchart', 170)}`)}
${q(2, `A simple, written set of instructions: ${bl('Pseudocode', 170, 'pseudo code')}`)}
</div>
<div class="card w1">${sh('C', 'Which step is it?', 3)}
${q(1, 'You read carefully and identify what is required.', opts(['*Understand', 'Test', 'Improve']))}
${q(2, 'You run the program to check it works correctly.', opts(['Plan', '*Test', 'Implement']))}
${q(3, 'You build the flowchart in Flowgorithm.', opts(['Understand', '*Implement', 'Improve']))}
</div>
<div class="card w1">${sh('D', 'Trace the Even or Odd program', 4)}
<div class="split">
  ${pseudo([K('Start'), 'Input n', `${K('IF')} n MOD 2 = 0 ${K('THEN')}`, '&nbsp;&nbsp;Output “Even”', K('ELSE'), '&nbsp;&nbsp;Output “Odd”', K('End')])}
  <div>
    ${q(1, `n = 8 → output ${bl('Even', 110)}`)}
    ${q(2, `n = 7 → output ${bl('Odd', 110)}`)}
    ${q(3, `n = 0 → output ${bl('Even', 110)}`)}
    ${q(4, `13 MOD 2 = ${bl('1', 80, 'one')}`)}
  </div>
</div></div>
<div class="card w1">${sh('E', 'True or false?', 3)}
${tf(1, 'Problem solving uses logical and organised steps.', 1)}
${tf(2, 'You should test the program before planning it.', 0)}
${tf(3, 'If a test finds errors, you improve the solution.', 1)}
</div>` },

/* 6 */ { title: 'Problem Solving & Algorithms', short: 'Problem Solving & Algorithms', body: `
<div class="card w1">${sh('A', 'Fill in the gaps', 3)}
${bank(['solution', 'logical', 'step-by-step'])}
${q(1, `Problem solving is finding a suitable ${bl('solution', 140)} using ${bl('logical', 130)} and organised steps.`)}
${q(2, `An algorithm is a set of clear, ${bl('step-by-step', 180, 'step by step')} instructions.`)}
</div>
<div class="card w2">${sh('B', 'Order the algorithm (1–5)', 5)}
<p class="hint">Problem: find the sum of two numbers.</p>
${order([[4, 'Display the sum'], [1, 'Start'], [5, 'End'], [2, 'Input two numbers A and B'], [3, 'Calculate Sum = A + B']])}
</div>
<div class="card w2">${sh('C', 'Complete the flowchart', 3)}
<p class="hint">Problem: find the area of a rectangle.</p>
${flow([['f-term', 'Start'], ['f-io', bl('Input L, W', 150, 'input l w|input length width|input l and w|input length and width')], ['f-proc', bl('Area = L × W', 180, 'lxw|l x w|area = length x width|length x width|area=l*w')], ['f-io', bl('Output Area', 160, 'display area|print area')], ['f-term', 'End']])}
</div>
<div class="card w1">${sh('D', 'Circle the correct answer', 3)}
${q(1, 'A good algorithm must be…', opts(['*clear and ordered', 'as long as possible', 'written in English only']))}
${q(2, 'Which step comes after “Plan a solution”?', opts(['*Write the algorithm', 'Understand the problem', 'Improve']))}
${q(3, 'If A = 4 and B = 9, Sum = A + B is…', opts(['*13', '49', '36']))}
</div>
<div class="card w1">${sh('E', 'True or false?', 3)}
${tf(1, 'An algorithm can be written as steps or shown as a flowchart.', 1)}
${tf(2, 'Algorithms are only used by computers.', 0)}
${tf(3, 'Testing checks whether the solution works.', 1)}
</div>` },

/* 7 */ { title: 'Algorithms and Flowcharts', short: 'Algorithms & Flowcharts', body: `
<div class="card w2">${sh('A', 'Name each symbol', 5)}
<div class="syms">
  <div><span class="s-term"></span>${bl('Terminator', 190, 'start end|start/end|terminal|start or end')}</div>
  <div><span class="s-dec"></span>${bl('Decision', 190, 'condition|question')}</div>
  <div><span class="s-io"></span>${bl('Input / Output', 190, 'input output|input|output|io|input or output')}</div>
  <div><span class="s-proc"></span>${bl('Process', 190, 'action|calculation')}</div>
  <div><span class="s-arrow"><svg viewBox="0 0 120 30"><path d="M4 15h100" stroke="#1d2b4f" stroke-width="5"/><path d="M98 5l16 10-16 10z" fill="#1d2b4f"/></svg></span>${bl('Flow line', 190, 'arrow|flowline|line|flow')}</div>
</div></div>
<div class="card w2">${sh('B', 'Complete the flowchart', 4)}
<p class="hint">Problem: find the average of two numbers.</p>
${flow([['f-term', 'Start'], ['f-io', 'Input A, B'], ['f-proc', bl('Total = A + B', 170, 'a+b|total=a+b|sum = a + b|sum=a+b')], ['f-proc', bl('Average = Total / 2', 210, 'total/2|average=total/2|(a+b)/2|average = (a+b)/2|total divided by 2')], ['f-io', bl('Output Average', 180, 'display average|print average')], ['f-term', bl('End', 80, 'stop|finish')]])}
</div>
<div class="card w1">${sh('C', 'Which symbol would you use?', 4)}
<div class="cols2">
${q(1, '“Is the number bigger than 10?”', opts(['*Decision', 'Process']))}
${q(2, '“Total = A + B”', opts(['*Process', 'Decision']))}
${q(3, '“Read A and B”', opts(['*Input / Output', 'Terminator']))}
${q(4, '“Start” and “End”', opts(['*Terminator', 'Process']))}
</div></div>
<div class="card w1">${sh('D', 'True or false?', 3)}
${tf(1, 'A flowchart is a visual way to show an algorithm.', 1)}
${tf(2, 'Arrows show the order of the steps.', 1)}
${tf(3, 'A decision symbol has three possible answers.', 0)}
</div>` },

/* 8 */ { title: 'Programming with Flowgorithm', short: 'Flowgorithm', body: `
<div class="card w1">${sh('A', 'Which button is it?', 5)}
${bank(['Run', 'Stop', 'Step', 'Save', 'Open'])}
<div class="cols2">
${q(1, `Start the program: ${bl('Run', 110)}`)}
${q(2, `End the program: ${bl('Stop', 110)}`)}
${q(3, `Run one step at a time: ${bl('Step', 110)}`)}
${q(4, `Keep your work: ${bl('Save', 110)}`)}
${q(5, `Open an existing file: ${bl('Open', 110)}`)}
</div></div>
<div class="card w2">${sh('B', 'Name the part of the window', 3)}
${bank(['Menu bar', 'Toolbar', 'Work area'])}
${q(1, `Has File, Edit, Program, Tools, Help: ${bl('Menu bar', 150, 'menu')}`)}
${q(2, `Has the run, stop and step buttons: ${bl('Toolbar', 150, 'tool bar')}`)}
${q(3, `Where you build your flowchart: ${bl('Work area', 150, 'work space|workspace|working area')}`)}
</div>
<div class="card w2">${sh('C', 'Order the steps (1–5)', 5)}
${order([[3, 'Connect the symbols with arrows.'], [1, 'Open Flowgorithm.'], [5, 'Run and test your program.'], [2, 'Add the required symbols.'], [4, 'Enter the instruction in each symbol.']])}
</div>
<div class="card w1">${sh('D', 'Trace the Multiply program', 3)}
<div class="split">
  ${pseudo([K('Start'), 'Input A, B', 'Result ← A × B', 'Output Result', K('End')])}
  <div>
    ${q(1, `A = 6, B = 7 → Result = ${bl('42', 90)}`)}
    ${q(2, `A = 10, B = 0 → Result = ${bl('0', 90, 'zero')}`)}
    ${q(3, `A = 3, B = 2.5 → Result = ${bl('7.5', 90, '7,5')}`)}
  </div>
</div></div>
<div class="card w1">${sh('E', 'Circle the correct answer', 2)}
${q(1, 'Flowgorithm lets us…', opts(['*design, test and run flowcharts', 'edit photos', 'browse the web']))}
${q(2, '“Result ← A × B” goes in which symbol?', opts(['Input', '*Process (assignment)', 'Output']))}
</div>` },

/* 9 */ { title: 'Variables and Data Types', short: 'Variables & Data Types', body: `
<div class="card w1">${sh('A', 'Which data type is it?', 6)}
${tick(['Integer', 'Real', 'String', 'Boolean'], [['250', 0], ['3.5', 1], ['“ICT”', 2], ['True', 3], ['-3', 0], ['“Year 8”', 2]], 'sm')}
</div>
<div class="card w1">${sh('B', 'Circle the correct answer', 3)}
${q(1, 'A variable is…', opts(['*a named space in memory', 'a type of loop', 'a fixed number']))}
${q(2, 'Best data type for a price like 9.99:', opts(['*Real', 'Integer', 'Boolean']))}
${q(3, 'Best data type for “Is the light on?”:', opts(['*Boolean', 'String', 'Integer']))}
</div>
<div class="card w1">${sh('C', 'Trace the program', 4)}
<div class="split">
  ${pseudo([`${K('Declare')} score : Integer`, `${K('Input')} score`, 'score ← score + 10', `${K('Output')} “New score: ”, score`])}
  <div class="cols2 tight">
    ${q(1, `Input 50 → ${bl('60', 80)}`)}
    ${q(2, `Input 0 → ${bl('10', 80)}`)}
    ${q(3, `Input 95 → ${bl('105', 80)}`)}
    ${q(4, `Input -10 → ${bl('0', 80, 'zero')}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'Fill in the gaps', 3)}
${bank(['declare', 'Integer', 'change'])}
${q(1, `We ${bl('declare', 130)} a variable to create it. Whole numbers use the ${bl('Integer', 130)} type.`)}
${q(2, `A variable's value can ${bl('change', 120)} while the program runs.`)}
</div>
<div class="card w1">${sh('E', 'Explain', 2)}
${q('', 'Give <b>two</b> reasons why we use variables.')}
<div class="row2"><span>1. ${bl('e.g. to store data', 340, 'v:varwhy')}</span><span>2. ${bl('e.g. to update data', 340, 'v:varwhy')}</span></div>
</div>` },

/* 10 */ { title: 'Variables in Programming', short: 'Variables in Programming', body: `
<div class="card w1">${sh('A', 'Match each variable to its type', 5)}
${tick(['Integer', 'Real', 'String', 'Boolean', 'Array'], [['age = 14', 0], ['price = 9.99', 1], ['name = “Sara”', 2], ['isFound = True', 3], ['scores = [10, 15, 20]', 4]], 'sm')}
</div>
<div class="card w2">${sh('B', 'Order the steps (1–5)', 5)}
${order([[4, 'Assign a value to it.'], [1, 'Declare (create) the variable.'], [5, 'Use it in your program.'], [2, 'Give it a name.'], [3, 'Choose the data type.']])}
</div>
<div class="card w2">${sh('C', 'Arrays', 3)}
<div class="code sm">scores = [10, 15, 20]</div>
${q(1, `How many values? ${bl('3', 70, 'three')}`)}
${q(2, `Total of all values: ${bl('45', 70)}`)}
${q(3, `Positions start at 0, so scores[1] = ${bl('15', 70)}`)}
</div>
<div class="card w1">${sh('D', 'Spot the mistake', 2)}
<div class="split">
  ${pseudo([`${K('Input')} age`, 'age ← 14', `${K('Output')} age`])}
  <div>
    ${q(1, `Ali enters 12. What is output? ${bl('14', 80)}`)}
    ${q(2, `Which line should be removed? ${bl('age ← 14', 160, 'age = 14|age 14|line 2|2|the second line')}`)}
  </div>
</div></div>
<div class="card w1">${sh('E', 'Circle the correct answer', 3)}
${q(1, 'The best variable name for a total:', opts(['*total', '2total', 'my total']))}
${q(2, 'Which one is <b>not</b> a data type?', opts(['Integer', 'String', '*Flowchart']))}
${q(3, 'A variable that stores “Hello” is a…', opts(['*String', 'Real', 'Boolean']))}
</div>` },

/* 11 */ { title: 'Selection: The IF Statement', short: 'Selection: IF', body: `
<div class="card w1">${sh('A', 'Fill in the gaps', 3)}
${bank(['condition', 'true', 'ELSE'])}
${q(1, `Selection chooses between actions based on a ${bl('condition', 150)}.`)}
${q(2, `One-way IF runs its action only if the condition is ${bl('true', 100)}. Two-way selection adds ${bl('ELSE', 100)}.`)}
</div>
<div class="card w1">${sh('B', 'Trace: Pass or Fail', 4)}
<div class="split">
  ${pseudo([`${K('IF')} mark ≥ 50 ${K('THEN')}`, '&nbsp;&nbsp;Output “Pass”', K('ELSE'), '&nbsp;&nbsp;Output “Fail”', K('END IF')])}
  <div class="cols2 tight">
    ${q(1, `mark = 75 → ${bl('Pass', 100)}`)}
    ${q(2, `mark = 50 → ${bl('Pass', 100)}`)}
    ${q(3, `mark = 49 → ${bl('Fail', 100)}`)}
    ${q(4, `mark = 0 → ${bl('Fail', 100)}`)}
  </div>
</div></div>
<div class="card w1">${sh('C', 'One-way or two-way selection?', 3)}
${tick(['One-way', 'Two-way'], [['IF raining THEN take an umbrella END IF', 0], ['IF age ≥ 18 THEN “Adult” ELSE “Child” END IF', 1], ['IF score > 100 THEN Output “Bonus!” END IF', 0]], 'sm wide')}
</div>
<div class="card w2">${sh('D', 'Complete the pseudocode', 3)}
<p class="hint" style="margin-top:0">Display “Adult” if age is 18 or more, otherwise “Child”.</p>
${pseudo([`${bl('IF', 70)} age ≥ 18 ${K('THEN')}`, '&nbsp;&nbsp;Output “Adult”', bl('ELSE', 90), '&nbsp;&nbsp;Output “Child”', bl('END IF', 120, 'endif|end')])}
</div>
<div class="card w2">${sh('E', 'True or false?', 3)}
${tf(1, 'The decision symbol is a diamond.', 1)}
${tf(2, 'A condition is either true or false.', 1)}
${tf(3, 'One-way selection always has ELSE.', 0)}
</div>` },

/* 12 */ { title: 'Selection: Even or Odd', short: 'Selection: Even or Odd', body: `
<div class="card w1">${sh('A', 'MOD: circle the correct answer', 4)}
<div class="cols2">
${q(1, '10 MOD 2 =', opts(['*0', '1', '5']))}
${q(2, '7 MOD 2 =', opts(['*1', '0', '3']))}
${q(3, '17 MOD 5 =', opts(['*2', '3', '12']))}
${q(4, 'n is even when n MOD 2 =', opts(['*0', '1', '2']))}
</div></div>
<div class="card w1">${sh('B', 'Trace the program', 4)}
<div class="split">
  ${pseudo(['Input n', `${K('IF')} n MOD 2 = 0 ${K('THEN')}`, '&nbsp;&nbsp;Output “Even”', K('ELSE'), '&nbsp;&nbsp;Output “Odd”', K('ENDIF')])}
  <div class="cols2 tight">
    ${q(1, `n = 14 → ${bl('Even', 100)}`)}
    ${q(2, `n = 9 → ${bl('Odd', 100)}`)}
    ${q(3, `n = 0 → ${bl('Even', 100)}`)}
    ${q(4, `n = 101 → ${bl('Odd', 100)}`)}
  </div>
</div></div>
<div class="card w2">${sh('C', 'Complete the pseudocode', 4)}
<p class="hint" style="margin-top:0">Display “Positive” if n is more than 0, otherwise “Not positive”.</p>
${pseudo([bl('Input', 100, 'read'), `${bl('IF', 70)} n > 0 ${bl('THEN', 100)}`, '&nbsp;&nbsp;Output “Positive”', bl('ELSE', 90), '&nbsp;&nbsp;Output “Not positive”', K('ENDIF')])}
</div>
<div class="card w2">${sh('D', 'Which symbol?', 3)}
${bank(['Terminator', 'Decision', 'Input / Output'])}
${q(1, `Start and End: ${bl('Terminator', 160, 'terminal|start end')}`)}
${q(2, `n MOD 2 = 0 ? ${bl('Decision', 160, 'diamond')}`)}
${q(3, `Output “Even”: ${bl('Input / Output', 160, 'input output|output|io|parallelogram')}`)}
<div class="sep"></div>
${sh('E', 'True or false?', 2)}
${tf(1, 'IF…ELSE chooses between two actions.', 1)}
${tf(2, 'ELSE runs when the condition is true.', 0)}
</div>` },

/* 13 */ { title: 'Loops (Repetition)', short: 'Loops', body: `
<div class="card w1">${sh('A', 'Fill in the gaps', 3)}
${bank(['repeats', 'FOR', 'WHILE'])}
${q(1, `A loop ${bl('repeats', 120, 'repeat')} a set of instructions.`)}
${q(2, `A ${bl('FOR', 100)} loop is used when we know how many times; a ${bl('WHILE', 110)} loop when we do not.`)}
</div>
<div class="card w1">${sh('B', 'FOR loop or WHILE loop?', 4)}
${tick(['FOR', 'WHILE'], [['Print “Hello” 5 times', 0], ['Keep asking for the password until it is correct', 1], ['Add up 10 marks', 0], ['Keep playing while lives > 0', 1]], 'sm wide')}
</div>
<div class="card w1">${sh('C', 'Trace the loops', 4)}
<div class="split">
  ${pseudo(['total ← 0', `${K('FOR')} i ← 1 ${K('TO')} 4`, '&nbsp;&nbsp;total ← total + i', K('ENDFOR'), 'Output total'])}
  <div>
    ${q(1, `How many times does the loop run? ${bl('4', 70, 'four')}`)}
    ${q(2, `What is output? ${bl('10', 70, 'ten')}`)}
    ${q(3, `FOR i ← 1 TO 3: Output i → ${bl('1 2 3', 110, '123|1,2,3|1, 2, 3')}`)}
    ${q(4, `FOR i ← 1 TO 5: Output “Hi” → how many “Hi”? ${bl('5', 70, 'five')}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'Circle the correct answer', 3)}
${q(1, 'i starts at 1, adds 1 each time, repeats while i ≤ 5. It repeats…', opts(['4 times', '*5 times', '6 times']))}
${q(2, 'In a WHILE loop the counter never changes. What happens?', opts(['*It never stops', 'It stops at once']))}
${q(3, 'Which flowchart symbol checks the loop condition?', opts(['*Decision', 'Terminator', 'Process']))}
</div>
<div class="card w1">${sh('E', 'True or false?', 2)}
${tf(1, 'Loops make programs shorter and more efficient.', 1)}
${tf(2, 'A FOR loop is condition-controlled.', 0)}
</div>` },

/* 14 */ { title: 'Searching Algorithms', short: 'Searching Algorithms', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 4)}
${q(1, 'Linear search checks…', opts(['*each item one by one', 'the middle item first']))}
${q(2, 'Binary search only works on a list that is…', opts(['*sorted', 'short', 'made of words']))}
${q(3, 'Best for a small, unsorted list:', opts(['*Linear search', 'Binary search']))}
${q(4, 'Faster for a large, sorted list:', opts(['Linear search', '*Binary search']))}
</div>
<div class="card w2">${sh('B', 'Linear search', 3)}
<div class="nums">${[8, 3, 15, 22, 6].map(x => `<i>${x}</i>`).join('')}</div>
${q(1, `Find 22: how many checks? ${bl('4', 70, 'four')}`)}
${q(2, `Find 8: how many checks? ${bl('1', 70, 'one')}`)}
${q(3, `Find 10: how many checks? ${bl('5', 70, 'five')}`)}
</div>
<div class="card w2">${sh('C', 'Binary search', 3)}
<div class="nums">${[4, 9, 13, 21, 30, 37, 45].map(x => `<i>${x}</i>`).join('')}</div>
${q(1, `Find 37. First middle item checked: ${bl('21', 70)}`)}
${q(2, `37 is bigger, so search the ${bl('right', 100, 'upper|second|top|right half|higher')} half.`)}
${q(3, `Next middle item checked: ${bl('37', 70)}`)}
</div>
<div class="card w1">${sh('D', 'Linear or binary search?', 3)}
${tick(['Linear', 'Binary'], [['Find a name in an unsorted class list', 0], ['Find a word in an alphabetical dictionary', 1], ['Find a number in a sorted list of 1,000,000 numbers', 1]], 'sm wide')}
</div>
<div class="card w1">${sh('E', 'Think about it', 2)}
${q('', 'Can you use binary search on the list 12, 5, 30, 8?')}
<div class="row2"><span>Yes or no? ${bl('No', 90)}</span><span>Why? ${bl('it is not sorted', 300, 'v:sorted')}</span></div>
</div>` },

/* 15 */ { title: 'Artificial Intelligence (AI)', short: 'Artificial Intelligence', body: `
<div class="card w1">${sh('A', 'Fill in the gaps', 3)}
${bank(['learn', 'decisions', 'human'])}
${q('', `AI is the ability of machines to ${bl('learn', 110)}, think, solve problems and make ${bl('decisions', 140, 'decision')} like a ${bl('human', 110, 'person|people|humans')}.`)}
</div>
<div class="card w1">${sh('B', 'AI or automation?', 6)}
${tick(['AI', 'Automation'], [['A washing machine running a set program', 1], ['A virtual assistant answering your questions', 0], ['A traffic light that changes every 60 seconds', 1], ['A self-driving car', 0], ['A chatbot that understands questions', 0], ['A factory robot repeating the same task', 1]], 'sm wide')}
</div>
<div class="card w1">${sh('C', 'Where is AI used?', 5)}
${bank(['Robotics', 'Healthcare', 'Transport', 'Entertainment', 'Education'])}
<div class="cols2">
${q(1, `Diagnosing diseases: ${bl('Healthcare', 160, 'health|medicine')}`)}
${q(2, `Self-driving cars: ${bl('Transport', 160, 'transportation')}`)}
${q(3, `Personalised learning: ${bl('Education', 160, 'school|learning')}`)}
${q(4, `Smarter games: ${bl('Entertainment', 160, 'games|gaming')}`)}
${q(5, `Smart machines: ${bl('Robotics', 160, 'robots|robot')}`)}
</div></div>
<div class="card w2">${sh('D', 'Benefit or limitation?', 4)}
${tick(['Benefit', 'Limit'], [['Works fast and accurately', 0], ['Can raise privacy concerns', 1], ['Can be expensive to develop', 1], ['Learns and improves over time', 0]], 'sm')}
</div>
<div class="card w2">${sh('E', 'True or false?', 2)}
${tf(1, 'Automation learns and improves over time.', 0)}
${tf(2, 'AI cannot fully replace human creativity.', 1)}
</div>` },

/* 16 */ { title: 'Machine Learning', short: 'Machine Learning', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 3)}
${q(1, 'Machine Learning is a branch of…', opts(['*Artificial Intelligence', 'binary', 'networking']))}
${q(2, 'ML lets computers learn from…', opts(['*data', 'cables', 'screens']))}
${q(3, 'ML finds patterns without being…', opts(['*explicitly programmed', 'switched on']))}
</div>
<div class="card w2">${sh('B', 'Order the steps (1–4)', 4)}
${order([[3, 'Test the model'], [1, 'Collect data'], [4, 'Make predictions'], [2, 'Train the model']])}
</div>
<div class="card w2">${sh('C', 'Benefit or limitation?', 4)}
${tick(['Benefit', 'Limit'], [['Needs lots of good data', 1], ['Improves over time', 0], ['May be biased', 1], ['Learns from real data', 0]], 'sm')}
</div>
<div class="card w1">${sh('D', 'Name the application', 5)}
${bank(['Image recognition', 'Language processing', 'Spam detection', 'Healthcare', 'Self-driving cars'])}
<div class="cols2">
${q(1, `A phone unlocks by seeing your face: ${bl('Image recognition', 210, 'face recognition|image')}`)}
${q(2, `A translation app: ${bl('Language processing', 210, 'language|translation')}`)}
${q(3, `Unwanted emails are filtered: ${bl('Spam detection', 210, 'spam|spam filter')}`)}
${q(4, `Finding illness in medical scans: ${bl('Healthcare', 210, 'health|medicine')}`)}
${q(5, `A car spots roads and obstacles: ${bl('Self-driving cars', 210, 'self driving|self-driving car|self driving car|transport')}`)}
</div></div>
<div class="card w1">${sh('E', 'Think about it', 2)}
${q(1, 'A model trained only on cat pictures is shown a dog. What might happen?', opts(['*A wrong prediction', 'It works perfectly']))}
${q(2, 'Why do we test a model with <b>new</b> data?', opts(['*To check how well it works', 'To make it faster']))}
</div>` },

/* 17 */ { title: 'Practical Challenges & Exam Practice', short: 'Exam Practice', body: `
<div class="card w1">${sh('A', 'Which skill do you need?', 4)}
${bank(['Flowchart', 'Pseudocode', 'Selection', 'Loop', 'Searching'])}
<div class="cols2">
${q(1, `Repeat an action 10 times: ${bl('Loop', 140, 'loops|for loop|repetition')}`)}
${q(2, `Decide between Pass or Fail: ${bl('Selection', 140, 'if|if else|decision')}`)}
${q(3, `Write steps as structured text: ${bl('Pseudocode', 140, 'pseudo code')}`)}
${q(4, `Find a value in a list: ${bl('Searching', 140, 'search|linear search|binary search')}`)}
</div></div>
<div class="card w1">${sh('B', 'Trace the challenge program', 5)}
<p class="hint" style="margin-top:0">The program asks for 5 marks, works out the average, then outputs “Pass” (average ≥ 50) or “Fail”.</p>
<div class="cols2">
${q(1, `Marks 40, 60, 70, 50, 80 → total = ${bl('300', 90)}`)}
${q(2, `…average = ${bl('60', 80)}`)}
${q(3, `…output = ${bl('Pass', 100)}`)}
${q(4, `Marks 30, 40, 50, 20, 10 → average = ${bl('30', 80)}`)}
${q(5, `…output = ${bl('Fail', 100)}`)}
</div></div>
<div class="card w2">${sh('C', 'Complete the pseudocode', 4)}
${pseudo(['total ← 0', `${K('FOR')} i ← 0 ${K('TO')} ${bl('4', 60)}`, `&nbsp;&nbsp;${K('INPUT')} marks[i]`, `&nbsp;&nbsp;total ← total + ${bl('marks[i]', 140, 'marks i|marksi|marks(i)|mark')}`, K('NEXT i'), `average ← total / ${bl('5', 60)}`, `${K('IF')} average ≥ 50 ${K('THEN')}`, `&nbsp;&nbsp;${K('OUTPUT')} “Pass”`, `${bl('ELSE', 90)}`, `&nbsp;&nbsp;${K('OUTPUT')} “Fail”`])}
</div>
<div class="card w2">${sh('D', 'Exam check', 5)}
${tf(1, 'Test with different values.', 1)}
${tf(2, 'Start coding before reading the question.', 0)}
${tf(3, 'Use the correct data types.', 1)}
${q(4, 'i ← 0, repeat while i < 5. Runs…', opts(['4', '*5', '6']))}
${q(5, 'Data type for an average:', opts(['*Real', 'Integer']))}
</div>` },
];

const stars = (cls = '', ro) => `<span class="stars ${cls}">${[1, 2, 3].map(i => `<i class="${ro ? 'rstar' : 'star'}" data-s="${i}"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg></i>`).join('')}</span>`;
const waves = `<svg class="wv top" viewBox="0 0 1055 90" preserveAspectRatio="none"><path d="M0 0h1055v38C860 70 700 18 520 34S180 74 0 40z" fill="#1d4fb8"/><path d="M0 40c180 34 340-6 520-6s340 36 535 4" stroke="#ffc83d" stroke-width="7" fill="none"/></svg>
<svg class="wv bot" viewBox="0 0 1055 90" preserveAspectRatio="none"><path d="M0 90h1055V46C880 14 700 70 520 52S170 14 0 48z" fill="#1d4fb8"/><path d="M0 48c170-34 340 4 520 4s360-56 535-6" stroke="#ffc83d" stroke-width="7" fill="none"/></svg>`;
const head = (small, title) => `<div class="hd"><img class="av" src="img/sarra.jpg" alt=""><div class="rib"><small>${small}</small><h2>${title}</h2></div></div>`;
const chkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`;
const UC = ['#1d5fd0', '#f08a12', '#d6337a', '#2f9e3c', '#7b4ddb'];
const ub = i => `<span class="ub" style="background:${UC[i % UC.length]}">${i + 1}</span>`;

function exPage(u, d) {
  const total = [...d.body.matchAll(/data-m="(\d+)"/g)].reduce((s, m) => s + +m[1], 0);
  d.total = total;
  return `<div class="ex prac" data-u="${u}">${waves}${head(`Unit ${u} · Practice`, d.title)}
  <div class="bd">${d.body}</div>
  <div class="ft"><button class="chk" data-u="${u}">${chkIcon}<span>Check my answers</span></button><span class="res">Score <b class="sc">–</b> / ${total}<i class="pc"></i></span><span class="conf">Confidence ${stars()}</span></div></div>`;
}
UNITS.forEach((d, i) => { d.html = exPage(i + 1, d); });
const N = UNITS.length;

function contents() {
  return `<div class="ex">${waves}${head('Year 7 &amp; 8 · ICT', 'Contents')}
  <div class="bd"><div class="card w1 toc-card">
   <div class="toc-h"><span>Unit</span><span>Topic</span><span>Page</span></div>
   ${UNITS.map((u, i) => `<button class="toc" data-u="${i + 1}">${ub(i)}<span class="tt2">${u.title}</span><span class="pg2">${2 * i + 6}</span></button>`).join('')}
  </div></div></div>`;
}

function howTo() {
  const steps = [['Read', 'Read the lesson notes on the left-hand page. Look at the examples and key takeaways.'], ['Practise', 'Answer the practice page on the right without looking back at the notes.'], ['Check', 'Press <strong>Check my answers</strong>. Green means correct, red shows you the right answer.'], ['Improve', 'Read the notes again, press <strong>Try again</strong> and fix your mistakes.']];
  const auto = [['1:00', 'Stay on a notes page for <b>1 minute</b> and it is ticked as read in your tracker.'], [chkIcon, 'Your practice page is <b>marked instantly</b> and your score goes into your tracker.'], ['★', `Finish all ${N} practice pages to unlock your <b>certificate</b>. Your results are sent to Mrs Sarra.`]];
  return `<div class="ex">${waves}${head('Before you start', 'How to Use This Booklet')}
  <div class="bd">
   <div class="card w1"><div class="steps">${steps.map((s, i) => `<div><b>${i + 1}</b><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div></div>
   <div class="card w1 auto">${sh('', 'Your booklet works for you', 0).replace(/<em>.*?<\/em>/, '').replace('<b></b>', '')}
    ${auto.map(a => `<div class="au-row"><span class="au-ic">${a[0]}</span><p>${a[1]}</p></div>`).join('')}</div>
   <div class="card w1 tips"><h4>Top revision tips</h4><ul><li>Revise a little every day: one or two units at a time.</li><li><b>Cover, say, check:</b> cover the notes, explain the key words out loud, then check.</li><li>Build the examples for real in Flowgorithm and test them with different values.</li><li>Stuck? Write your question down and ask Mrs Sarra in class.</li></ul></div>
  </div></div>`;
}

function tracker() {
  return `<div class="ex">${waves}${head('Fills in by itself', 'My Revision Tracker')}
  <div class="bd">
   <div class="card w1 who"><span>Name: <b class="js-name wl"></b></span><span>Class: <b class="js-class wl sm"></b></span><button class="edit-name">Change</button></div>
   <div class="card w1">
    <table class="trk trk17"><tr><th>Unit</th><th>Topic</th><th>Notes</th><th>Practice</th><th>Score</th><th>Confidence</th></tr>
    ${UNITS.map((u, i) => `<tr><td>${ub(i)}</td><td>${u.short}</td><td class="auto" data-tr="nr" data-u="${i + 1}"></td><td class="auto" data-tr="pd" data-u="${i + 1}"></td><td class="auto scr" data-tr="sc" data-u="${i + 1}">– / ${u.total}</td><td data-tr="cf" data-u="${i + 1}">${stars('sm', 1)}</td></tr>`).join('')}</table>
   </div>
   <div class="card w1 prog-card"><div class="pl"><b>Booklet progress</b><span class="js-prog">0 of ${2 * N} tasks done</span></div><div class="bar"><i class="js-progbar"></i></div></div>
  </div></div>`;
}

function cert() {
  return `<div class="ex cert">${waves}${head('All your hard work', 'My Results')}
  <div class="bd">
   <div class="card w1 c-top"><div><small>Well done,</small><b class="js-name big"></b><span>Class <b class="js-class"></b></span></div>
     <div class="c-score"><b class="js-total">–</b><span>out of <i class="js-max"></i></span><em class="js-pct"></em></div></div>
   <div class="card w1"><div class="cgrid">${UNITS.map((u, i) => `<div class="crow">${ub(i)}<span class="cn">${u.short}</span><span class="cbar"><i data-cb="${i + 1}"></i></span><span class="cs" data-cs="${i + 1}">– / ${u.total}</span></div>`).join('')}</div></div>
   <div class="card w1 c-msg"><span class="bigstars">${stars('', 1)}</span><p class="js-msg">Complete the practice pages to see your results here.</p>
     <div class="c-act"><button class="cbtn send-res"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8z"/></svg>Send my results to Mrs Sarra</button><button class="cbtn gold open-cert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/></svg><span class="js-certlbl">My certificate</span></button></div>
     <p class="js-sendst sendst"></p></div>
  </div></div>`;
}

const plate = (inner) => `<div class="endp"><div class="plate">${inner}</div></div>`;
const endFront = () => plate(`<small>This booklet belongs to</small><b class="js-name wl"></b><span>Class: <b class="js-class wl sm"></b></span><em>Year 7 &amp; 8 ICT · Mrs Sarra Ben Amara</em>`);
const endBack = () => plate(`<small>Keep practising!</small><b class="kp">Every expert was once a beginner.</b><em>Year 7 &amp; 8 ICT · Mrs Sarra Ben Amara</em>`);

return { UNITS, howTo, tracker, cert, contents, endFront, endBack, SHORT: UNITS.map(u => u.short) };
})();
