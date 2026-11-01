export default function Button({color, onClick, value, type = "button", disabled}){
    return (
        <button
          type={type}
          disabled={disabled}
          className={` ${color} text-white px-5 py-3 rounded-3xl text-xl font-bold hover:cursor-pointer disabled:opacity-50`}
          onClick={onClick}
        >
          {value}
        </button>
    );
}