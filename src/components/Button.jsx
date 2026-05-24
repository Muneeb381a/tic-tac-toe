const Button = ({ resetGame, text = "New Game" }) => {
    return <button onClick={() => resetGame()}>{text}</button>;
};

export default Button;
