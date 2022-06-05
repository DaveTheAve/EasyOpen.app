import {ApiProperty} from "@nestjs/swagger";

export class CreateLinkListDto {
  @ApiProperty({ type: String })
  title: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String })
  password: string;

  @ApiProperty({ type: Number, format: 'timestamp' })
  expires: number;

  @ApiProperty({ type: Boolean })
  isPublic: boolean;
}
