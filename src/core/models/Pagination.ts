export class Pagination {
  constructor(
    public page = 0,
    public linesPerPage = 5,
    public direction: "ASC" | "DESC" = "ASC",
    public orderBy = "name",
  ) {}
}
