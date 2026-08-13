import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../service/auth.service";

export const adminGuard: CanActivateFn = async () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    try{
        const isAdmin = await authService.isAdmin();

        if(isAdmin){
            return true;
        }

        return router.createUrlTree(['/']);
    }
    catch(error){
        console.error('Admin authorization failed', error);
        return router.createUrlTree(['/']);
    }
}