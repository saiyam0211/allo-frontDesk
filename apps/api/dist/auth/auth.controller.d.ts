import { AuthService } from './auth.service';
import { LoginDto, RefreshTokenDto, LoginResponseDto } from '../dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<LoginResponseDto>;
    refresh(refreshTokenDto: RefreshTokenDto): Promise<LoginResponseDto>;
}
//# sourceMappingURL=auth.controller.d.ts.map