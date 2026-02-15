import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        console.log(`[AuthDebug] Validating user: ${email}`);
        const user = await this.usersService.findByEmail(email);

        if (!user) {
            console.log('[AuthDebug] User not found in DB');
            return null;
        }

        console.log(`[AuthDebug] User found: ${user.id}`);
        console.log(`[AuthDebug] Stored hash: ${user.password}`);
        console.log(`[AuthDebug] Plain pass provided: ${pass}`);

        if (user.password) {
            const isMatch = await bcrypt.compare(pass, user.password);
            console.log(`[AuthDebug] Password match result: ${isMatch}`);
            if (isMatch) {
                const { password, ...result } = user;
                return result;
            }
        } else {
            console.log('[AuthDebug] No password stored for user');
        }

        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                isActive: user.isActive,
                profile: user.profile
            }
        };
    }
}
