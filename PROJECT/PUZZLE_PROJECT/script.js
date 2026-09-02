const board = document.getElementById("board");

const piecesContainer =
    document.getElementById("pieces");

const message =
    document.getElementById("message");

const resetButton =
    document.getElementById("reset");


let draggedPiece = null;

let placedCount = 0;


/* =================================
   DRAG START
   ================================= */

document.querySelectorAll(".piece").forEach(piece => {

    piece.addEventListener("dragstart", function(event) {

        draggedPiece = piece;

        event.dataTransfer.setData(
            "text/plain",
            piece.dataset.piece
        );

        piece.style.opacity = "0.5";

    });


    piece.addEventListener("dragend", function() {

        piece.style.opacity = "1";

    });

});


/* =================================
   ALLOW DROP
   ================================= */

board.addEventListener("dragover", function(event) {

    event.preventDefault();

});


/* =================================
   DROP PIECE
   ================================= */

board.addEventListener("drop", function(event) {

    event.preventDefault();


    if (!draggedPiece) {

        return;

    }


    if (draggedPiece.classList.contains("placed")) {

        return;

    }


    /* Get board position */

    const boardRect =
        board.getBoundingClientRect();


    /* Mouse position inside board */

    const mouseX =
        event.clientX - boardRect.left;

    const mouseY =
        event.clientY - boardRect.top;


    /* Find column */

    const col =
        Math.floor(
            mouseX /
            (boardRect.width / 3)
        );


    /* Find row */

    const row =
        Math.floor(
            mouseY /
            (boardRect.height / 3)
        );


    /* Calculate target number */

    const targetNumber =
        row * 3 + col + 1;


    /* Get dragged piece number */

    const pieceNumber =
        Number(
            draggedPiece.dataset.piece
        );


    /* =================================
       CHECK CORRECT POSITION
       ================================= */

    if (targetNumber === pieceNumber) {

        /*
           Correct!

           Move piece inside board.
        */

        draggedPiece.classList.add("placed");


        /*
           Position piece exactly
           inside the correct cell.
        */

        draggedPiece.style.left =
            `${col * 33.3333}%`;

        draggedPiece.style.top =
            `${row * 33.3333}%`;


        /*
           Move image into board
        */

        board.appendChild(
            draggedPiece
        );


        placedCount++;


        /* Message */

        if (placedCount === 9) {

            message.textContent =
                "🎉 Congratulations! Puzzle Completed!";

        } else {

            message.textContent =
                `✅ Correct! ${placedCount}/9 pieces placed.`;

        }


        draggedPiece = null;

    } else {

        message.textContent =
            "❌ Wrong position! Try again.";

    }

});


/* =================================
   RESET
   ================================= */

resetButton.addEventListener("click", function() {


    document
        .querySelectorAll(".piece")
        .forEach(piece => {


            /*
               Remove placed class
            */

            piece.classList.remove(
                "placed"
            );


            /*
               Remove position
            */

            piece.style.left = "";

            piece.style.top = "";

            piece.style.opacity = "1";


            /*
               Put piece back
               into pieces container
            */

            piecesContainer.appendChild(
                piece
            );

        });


    placedCount = 0;

    draggedPiece = null;

    message.textContent = "";

});