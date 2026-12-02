import { addLocale, locale, localeOptions, LocaleOptions } from "primereact/api";

const aria = {
  ...(localeOptions("en") as LocaleOptions).aria,
  close: "Fechar",
  firstPageLabel: "Primeira página",
  lastPageLabel: "Última página",
  nextPageLabel: "Próxima página",
  previousPageLabel: "Página anterior",
  rowsPerPageLabel: "Registros por página",
  selectRow: "Selecionar registro",
  unselectRow: "Desmarcar registro",
  selectAll: "Selecionar todos",
  unselectAll: "Desmarcar todos",
};

addLocale("pt-BR", {
  accept: "Sim",
  reject: "Não",
  emptyMessage: "Nenhum resultado encontrado",
  aria,
});

locale("pt-BR");
