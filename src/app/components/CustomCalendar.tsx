import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth } from "date-fns";
import { pt } from "date-fns/locale";

interface CustomCalendarProps {
  selected?: Date;
  onSelect: (date: Date) => void;
  disabled: (date: Date) => boolean;
}

export function CustomCalendar({ selected, onSelect, disabled }: CustomCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Preencher dias do início do mês para começar na segunda-feira
  const startDay = monthStart.getDay();
  const emptyCellsBefore = startDay === 0 ? 6 : startDay - 1;

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDayClick = (day: Date) => {
    const isDisabledDay = disabled(day);
    console.log("Day clicked:", day, "Is disabled:", isDisabledDay);

    if (!isDisabledDay) {
      onSelect(day);
    }
  };

  return (
    <div className="p-4 bg-white">
      {/* Header com navegação */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="p-2 hover:bg-amber-50 rounded-lg transition-colors"
          aria-label="Mês anterior"
        >
          <ChevronLeft className="w-5 h-5 text-amber-900" />
        </button>
        <div className="font-medium text-amber-900 capitalize">
          {format(currentMonth, "MMMM yyyy", { locale: pt })}
        </div>
        <button
          type="button"
          onClick={handleNextMonth}
          className="p-2 hover:bg-amber-50 rounded-lg transition-colors"
          aria-label="Próximo mês"
        >
          <ChevronRight className="w-5 h-5 text-amber-900" />
        </button>
      </div>

      {/* Dias da semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-amber-800/70 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Grid de dias */}
      <div className="grid grid-cols-7 gap-1">
        {/* Células vazias antes do primeiro dia */}
        {Array.from({ length: emptyCellsBefore }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Dias do mês */}
        {days.map((day) => {
          const isSelected = selected && isSameDay(day, selected);
          const isDisabled = disabled(day);
          const isToday = isSameDay(day, new Date());

          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => handleDayClick(day)}
              disabled={isDisabled}
              className={`
                aspect-square p-2 text-sm rounded-lg transition-all font-normal
                ${isSelected ? "bg-amber-600 text-white font-semibold shadow-md hover:bg-amber-700" : ""}
                ${!isSelected && !isDisabled && isToday ? "bg-amber-100 text-amber-900 font-medium hover:bg-amber-200" : ""}
                ${!isSelected && !isDisabled && !isToday ? "hover:bg-amber-50 text-amber-900 hover:font-medium" : ""}
                ${isDisabled ? "text-gray-300 bg-gray-50 cursor-not-allowed opacity-50" : "cursor-pointer active:scale-95"}
                ${isDisabled && isToday ? "line-through" : ""}
              `}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>

      {/* Legenda */}
      <div className="mt-4 pt-4 border-t border-amber-100 space-y-1.5 text-xs text-amber-800/70">
        <p className="font-medium text-amber-900 mb-2">Legenda:</p>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-600 rounded shadow-sm" />
          <span>Data selecionada</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-100 rounded" />
          <span>Hoje</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-50 border border-gray-200 rounded opacity-50" />
          <span>Indisponível</span>
        </div>
        <p className="text-[10px] text-amber-700/60 mt-2 italic">
          * Não aceitamos encomendas aos domingos e feriados nacionais
        </p>
      </div>
    </div>
  );
}
