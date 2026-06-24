<?php

namespace Database\Seeders;

use App\Models\Employee;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Employee::create(['name' => 'Nguyen Van A']);
        Employee::create(['name' => 'Tran Thi B']);
        Employee::create(['name' => 'Le Van C']);
    }
}
