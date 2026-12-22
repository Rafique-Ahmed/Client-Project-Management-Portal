<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::query()
            ->with('client')
            ->withCount('tasks')
            ->latest()
            ->paginate(20);

        return ProjectResource::collection($projects)->additional(['status' => 'success']);
    }

    public function store(StoreProjectRequest $request): JsonResponse
    {
        $project = Project::create($request->validated());

        return (new ProjectResource($project))
            ->additional(['status' => 'success'])
            ->response()
            ->setStatusCode(201);
    }

    public function show(string $id): JsonResponse
    {
        $project = Project::with('client', 'tasks')->findOrFail($id);

        return (new ProjectResource($project))
            ->additional(['status' => 'success'])
            ->response();
    }

    public function update(UpdateProjectRequest $request, string $id): JsonResponse
    {
        $project = Project::findOrFail($id);
        $project->update($request->validated());

        return (new ProjectResource($project))
            ->additional(['status' => 'success'])
            ->response();
    }

    public function destroy(string $id): JsonResponse
    {
        $project = Project::findOrFail($id);
        $project->delete();

        return response()->json([
            'message' => 'Project deleted successfully.',
            'status' => 'success',
        ]);
    }
}
