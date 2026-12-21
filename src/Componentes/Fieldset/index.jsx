export default function Fieldset({ title, type, name, marginBottom }) {
  return (
    <fieldset className={`flex flex-col ${marginBottom}`}>
      <label htmlFor={name} className="text-neutral-white mb-2">
        {title}
      </label>

      <input
        type={type}
        id={name}
        name={name}
        required
        className="bg-neutral-white w-[370px] rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-green"
      />
    </fieldset>
  );
}