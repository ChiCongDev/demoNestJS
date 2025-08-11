import { ApiProperty } from "@nestjs/swagger";

export class CreateBookParam {
    @ApiProperty()
    name: string;
}