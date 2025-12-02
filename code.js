document.addEventListener('DOMContentLoaded', function() {
    const board = document.getElementById('board');
    const container = document.querySelector('.board-container');
    const dialog = document.getElementById('dialog');
    const ddialog = document.getElementById('dialog-div')
    const dialog_close = document.getElementById('btn-close')

    const buttons = document.querySelectorAll('.node-b');

    const state = {
        pos: { x: 0, y: 0 },
        scale: 1,
        isDragging: false,
        startPos: { x: 0, y: 0 },
        startBoardPos: { x: 0, y: 0 }
    };

    const lines = {
        l1:  document.getElementById("l1"),
        l2:  document.getElementById("l2"),
        l3:  document.getElementById("l3"),
        l4:  document.getElementById("l4"),
        l5:  document.getElementById("l5"),
        l6:  document.getElementById("l6"),
        l7:  document.getElementById("l7"),
        l8:  document.getElementById("l8"),
        l9:  document.getElementById("l9"),
        l10: document.getElementById("l10"),
        l11: document.getElementById("l11"),
        l12: document.getElementById("l12"),
        l13: document.getElementById("l13"),
        l14: document.getElementById("l14"),
        l15: document.getElementById("l15"),
        l16: document.getElementById("l16"),
        l17: document.getElementById("l17"),
        l18: document.getElementById("l18"),
    };

    const fixedLines = {
        l1:  { x1: 980, y1: 50,  x2: 250,  y2: 200 },
        l2:  { x1: 950, y1: 75,  x2: 950,  y2: 250 },
        l3:  { x1: 980, y1: 50,  x2: 1600, y2: 200 },

        l4:  { x1: 250, y1: 250,  x2: 250,  y2: 350 },
        l5:  { x1: 250, y1: 350,  x2: 250,  y2: 500 },
        l6:  { x1: 250, y1: 500,  x2: 250,  y2: 650 },
        l7:  { x1: 300, y1: 650,  x2: 100,  y2: 800 },
        l8:  { x1: 200, y1: 650,  x2: 390,  y2: 800 },

        l9:  { x1: 950, y1: 75,  x2: 950,  y2: 400 },
        l10: { x1: 950, y1: 400,  x2: 950,  y2: 550 },
        l11: { x1: 950, y1: 550,  x2: 950,  y2: 700 },
        l12: { x1: 950, y1: 700, x2: 850, y2: 850 },
        l13: { x1: 950, y1: 700, x2: 1050, y2: 850 },

        l14: { x1: 1600, y1: 200, x2: 1600, y2: 350 },
        l15: { x1: 1600, y1: 200, x2: 1600, y2: 500 },
        l16: { x1: 1600, y1: 500, x2: 1600, y2: 650 },
        l17: { x1: 1600, y1: 650, x2: 1450, y2: 800 },
        l18: { x1: 1600, y1: 650, x2: 1750, y2: 800 }
    };

    function updateLines() {
        for (let key in lines) {
            const l = lines[key];
            const f = fixedLines[key];
            l.setAttribute("x1", f.x1);
            l.setAttribute("y1", f.y1);
            l.setAttribute("x2", f.x2);
            l.setAttribute("y2", f.y2);
        }
    }

    updateLines();

    function updateTransform() {
        board.style.transform = `translate(${state.pos.x}px, ${state.pos.y}px) scale(${state.scale})`;
        updateLines();
    }

    container.addEventListener('wheel', function(e) {
        e.preventDefault();
        const zoomAmount = 0.1;
        const mouseX = e.clientX - container.offsetLeft;
        const mouseY = e.clientY - container.offsetTop;

        const prevScale = state.scale;
        if (e.deltaY < 0) state.scale = Math.min(state.scale + zoomAmount, 3);
        else state.scale = Math.max(state.scale - zoomAmount, 1);

        const scaleDiff = state.scale / prevScale;
        state.pos.x = mouseX - (mouseX - state.pos.x) * scaleDiff;
        state.pos.y = mouseY - (mouseY - state.pos.y) * scaleDiff;

        updateTransform();
    }, { passive: false });

    container.addEventListener('mousedown', function(e) {
        e.preventDefault();
        state.isDragging = true;
        state.startPos = { x: e.clientX, y: e.clientY };
        state.startBoardPos = { ...state.pos };
        container.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', function(e) {
        if (!state.isDragging) return;
        e.preventDefault();
        state.pos.x = state.startBoardPos.x + (e.clientX - state.startPos.x) / state.scale;
        state.pos.y = state.startBoardPos.y + (e.clientY - state.startPos.y) / state.scale;
        updateTransform();
    });

    document.addEventListener('mouseup', function() {
        state.isDragging = false;
        container.style.cursor = 'grab';
    });

    container.addEventListener('touchstart', function(e) {
        if (e.touches.length === 1 && !e.target.classList.contains('node-b')) {
            e.preventDefault();
            const touch = e.touches[0];
            state.isDragging = true;
            state.startPos = { x: touch.clientX, y: touch.clientY };
            state.startBoardPos = { ...state.pos };
        }
    }, { passive: false });

    container.addEventListener('touchmove', function(e) {
        if (!state.isDragging || e.touches.length !== 1) return;
        e.preventDefault();
        const touch = e.touches[0];
        state.pos.x = state.startBoardPos.x + (touch.clientX - state.startPos.x) / state.scale;
        state.pos.y = state.startBoardPos.y + (touch.clientY - state.startPos.y) / state.scale;
        updateTransform();
    }, { passive: false });

    container.addEventListener('touchend', function() {
        state.isDragging = false;
    });

    updateTransform();

    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.id;   

            openInfoDialog(id);
            dialog.showModal();  
        });
    });

    dialog_close.addEventListener('click', function() {
        dialog.close()
    });

    function openInfoDialog(id) {
        text = ''

        if (id == 'main') {
            text = `<img src="img/img1.jpg" style="width: 100%; height: 90%">`
        }

        if (id === 'n1_2') {
            text = `<span>Тело сохраняет состояние покоя или равномерного прямолинейного движения, если на него не действуют силы или их действие скомпенсировано.<br>F = 0</span>`
        } else if (id == 'n2_2') {
            text = `<span>Ускорение тела пропорционально силе и обратно пропорционально массе</span>`
        } else if (id == 'n3_2') {
            text = `<span>Сила действия всегда вызывает силу противодействия, равную по модулю и противоположную по направлению</span>`
        } else if (id == 'n2_3') {
            text = `<span>Ключевые понятия:<br>Сила<br>Масса<br>Ускорение<br>Пропорциональность</span>`
        } else if (id == 'n3_3') {
            text = `<img src="img/img2.png" style="width: 100%; height: 90%">`
        } else if (id == 'n1_3') {
            text = `<img src="img/img3.jpg" style="width: 100%; height: 90%">`
        }

        if (id == 'n1_4') {
            text = `<img src="img/img4.png" style="width: 60%; height: 90%">`
        } else if (id == 'n2_4') {
            text = `<img src="img/img5.png" style="width: 60%; height: 90%">`
        } else if (id == 'n3_4') {
            text = `<img src="img/img6.png" style="width: 60%; height: 90%">`
        } else if (id == 'n1_5') {
            text = `<img src="img/img7.jpg" style="width: 100%; height: 90%">`
        } else if (id == 'n1_6') {
            text = `<img src="img/img8.jpg" style="width: 100%; height: 90%">`
        } else if (id == 'n3_6') {
            text = `<img src="img/img9.jpeg" style="width: 100%; height: 90%">`
        }
 
        ddialog.innerHTML = text
        dialog.showModal()
    }
});