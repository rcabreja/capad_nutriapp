export class CreateUserDto {
    email: string;
    password?: string;
    isActive?: boolean;
    firstName: string;
    lastName: string;
    profile?: any; // To allow passing profile data if needed, though better handled by separate DTO
}
