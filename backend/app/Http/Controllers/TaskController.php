<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\JsonResponse;

class TaskController extends Controller
{
    public function index()
    {
        $tasks = Task::query()
            ->with('project')
            ->latest()
            ->paginate(20);

        return TaskResource::collection($tasks)->additional(['status' => 'success']);
    }

    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = Task::create($request->validated());

        return (new TaskResource($task))
            ->additional(['status' => 'success'])
            ->response()
            ->setStatusCode(201);
    }

    public function show(string $id): JsonResponse
    {
        $task = Task::with('project')->findOrFail($id);

        return (new TaskResource($task))
            ->additional(['status' => 'success'])
            ->response();
    }

    public function update(UpdateTaskRequest $request, string $id): JsonResponse
    {
        $task = Task::findOrFail($id);
        $task->update($request->validated());

        return (new TaskResource($task))
            ->additional(['status' => 'success'])
            ->response();
    }

    public function destroy(string $id): JsonResponse
    {
        $task = Task::findOrFail($id);
        $task->delete();

        return response()->json([
            'message' => 'Task deleted successfully.',
            'status' => 'success',
        ]);
    }
}
