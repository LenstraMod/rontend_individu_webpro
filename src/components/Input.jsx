export default function Input({name,value,onChange,placeholder,type,min,step}){
    return (
        <input
          name={name}
          type={type}
          min={min}
          step={step}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="border rounded px-3 py-2"
        />
    );
}