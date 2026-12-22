<?php

namespace Tests\Feature;

use App\Models\Client;
use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_returns_token_and_rejects_bad_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'user@example.com',
            'password' => 'secret123',
        ]);

        $this->postJson('/api/login', ['email' => $user->email, 'password' => 'secret123'])
            ->assertOk()
            ->assertJsonStructure(['user' => ['id', 'name', 'email'], 'token', 'token_type']);

        $this->postJson('/api/login', ['email' => $user->email, 'password' => 'wrong'])
            ->assertUnauthorized()
            ->assertJson(['message' => 'Invalid credentials']);
    }

    public function test_register_and_logout_work(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'New User',
            'email' => 'new@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ]);

        $response->assertCreated()->assertJsonStructure(['user', 'token']);
        $token = $response->json('token');

        $this->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/logout')
            ->assertOk()
            ->assertJson(['message' => 'Successfully logged out']);
    }

    public function test_protected_routes_require_authentication(): void
    {
        $this->getJson('/api/clients')->assertUnauthorized();
        $this->getJson('/api/projects')->assertUnauthorized();
        $this->getJson('/api/projects/1/tasks')->assertUnauthorized();
    }

    public function test_client_crud_and_validation(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $created = $this->postJson('/api/clients', [
            'name' => 'Acme Corp',
            'email' => 'acme@example.com',
            'company' => 'Acme',
        ])->assertCreated()->assertJsonPath('data.name', 'Acme Corp');

        $id = $created->json('data.id');

        $this->getJson('/api/clients')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson("/api/clients/{$id}")->assertOk()->assertJsonPath('data.email', 'acme@example.com');
        $this->putJson("/api/clients/{$id}", ['name' => 'Acme Updated'])
            ->assertOk()
            ->assertJsonPath('data.name', 'Acme Updated');
        $this->postJson('/api/clients', ['name' => '', 'email' => 'invalid'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email']);
        $this->deleteJson("/api/clients/{$id}")->assertOk();
        $this->assertDatabaseMissing('clients', ['id' => $id]);
    }

    public function test_project_crud_and_validation(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $client = Client::create([
            'name' => 'Test Client',
            'email' => 'client-a@example.com',
        ]);

        $created = $this->postJson('/api/projects', [
            'client_id' => $client->id,
            'name' => 'Website Redesign',
            'status' => 'active',
        ])->assertCreated()->assertJsonPath('data.name', 'Website Redesign');

        $id = $created->json('data.id');

        $this->getJson('/api/projects')->assertOk()->assertJsonPath('data.0.client.name', $client->name);
        $this->putJson("/api/projects/{$id}", ['status' => 'completed'])
            ->assertOk()
            ->assertJsonPath('data.status', 'completed');
        $this->postJson('/api/projects', ['client_id' => 99999, 'name' => 'Bad'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['client_id']);
        $this->deleteJson("/api/projects/{$id}")->assertOk();
    }

    public function test_tasks_are_nested_under_projects_and_flat_route_does_not_exist(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $client = Client::create([
            'name' => 'Test Client',
            'email' => 'client-b@example.com',
        ]);
        $project = Project::create([
            'client_id' => $client->id,
            'name' => 'Test Project',
            'status' => 'planning',
        ]);

        $created = $this->postJson("/api/projects/{$project->id}/tasks", [
            'project_id' => $project->id,
            'title' => 'Setup CI',
            'status' => 'todo',
        ])->assertCreated()->assertJsonPath('data.title', 'Setup CI');

        $taskId = $created->json('data.id');

        $this->getJson("/api/projects/{$project->id}/tasks")
            ->assertOk()
            ->assertJsonCount(1, 'data');
        $this->putJson("/api/projects/{$project->id}/tasks/{$taskId}", ['status' => 'completed'])
            ->assertOk()
            ->assertJsonPath('data.status', 'completed');
        $this->deleteJson("/api/projects/{$project->id}/tasks/{$taskId}")->assertOk();
        $this->assertDatabaseMissing('tasks', ['id' => $taskId]);
        $this->postJson('/api/tasks', ['project_id' => $project->id, 'title' => 'Flat'])->assertNotFound();
    }
}
