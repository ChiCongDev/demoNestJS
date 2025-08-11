import { CreateBookParam } from "./create-book.param";

export class CreateBook {
    async execute(param: CreateBookParam) {
        return 'create book ' + param.name;
    }
}