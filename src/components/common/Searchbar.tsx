import { Search, X } from "lucide-react";

interface SearchbarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function Searchbar({
  value,
  onChange,
  placeholder = "Buscar serviço (ex.: limpeza, pasta térmica, formatação)...",
}: SearchbarProps) {
  return (
    <label className="input input-bordered flex items-center gap-2 w-full">
      <Search className="size-4 text-base-content/60 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="grow"
        aria-label="Buscar serviços"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="btn btn-ghost btn-xs btn-circle"
          aria-label="Limpar busca"
        >
          <X className="size-3.5" />
        </button>
      )}
    </label>
  );
}
