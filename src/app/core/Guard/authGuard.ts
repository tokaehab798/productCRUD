import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";

export const AuthGuard:CanActivateFn = ()=>{
    let router = inject(Router)
if( sessionStorage.getItem('token')!=null){
    return true
}
else{
router.navigate(['login'])
    return false
}
}