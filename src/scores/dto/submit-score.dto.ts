import { IsString, IsInt, Min, Max, Length, IsNotEmpty } from "class-validator";

export class SubmitScoreDto {
    @IsString()
    @IsNotEmpty({ message: 'username tidak boleh kosong' })
    @Length(3, 20, { message: "username harus antara 3 sampai 20 karakter" })
    username: string

    @IsInt({ message: "harus berupa angka bulat" })
    @Min(0, { message: "minimal wpm tidak mungkin minus" })
    @Max(300, { message: "apakah kamu manusia?" })
    wpm: number;

    @IsInt()
    @Min(0, { message: "akurasi tidak mungkin minus" })
    @Max(100, { message: "maksimal akurasi adalah 100%" })
    accuracy: number;
}