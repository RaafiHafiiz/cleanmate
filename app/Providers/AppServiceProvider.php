<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::define('pelanggan', function(User $user) {
            if($user->role === 'pelanggan'){
                return true;
            }
        });

        Gate::define('admin', function(User $user) {
            if($user->role === 'admin'){
                return true;
            }
        });
        
        Gate::define('cleaner', function(User $user) {
            if($user->role === 'cleaner'){
                return true;
            }
        });
    }
}
