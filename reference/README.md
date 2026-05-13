# Chess Tech Stack

    ExpressJS
    NodeJS
    SocketIO (for real time connections)
    Chess.JS




# Terminologies 
    Socket          connection to the server using Socket.Io


    Chess           An instance of the Chess class


    BoardElement    DOM Element with the ID "Chessboard"


    DraggedPiece    The piece being dragged during a drag-and-drop action


    SourceSquare    Stores the starting Square of the Dragged piece

    PlayerRole      Holds the Role of the Player(F.G,"W" for White, "B" for Black or Null for Spectator)






#   Further things





    1. RenderBoard            --                  1. SocketOn("PlayerRole")



    2. HandleMore            --                 2. SocketOn("SpectatorRole")


    3.GetPieceUnicode            --                  3. SocketOn("BoardState")

                                                            4. SocketOn("Move")