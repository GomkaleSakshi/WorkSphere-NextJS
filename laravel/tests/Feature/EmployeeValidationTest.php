<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

class EmployeeValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_employee_validation_fails_with_invalid_data(): void
    {
        $response = $this->postJson('/employees', [
            'name' => '',
            'email' => 'invalid-email',
            'department_id' => 9999,
        ]);

        $response->assertUnprocessable();

        $response->assertJsonValidationErrors([
            'name',
            'email',
            'department_id',
        ]);
    }
}