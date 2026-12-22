<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreClientRequest;
use App\Http\Requests\UpdateClientRequest;
use App\Http\Resources\ClientResource;
use App\Models\Client;
use Illuminate\Http\JsonResponse;

class ClientController extends Controller
{
    public function index()
    {
        $clients = Client::query()
            ->withCount('projects')
            ->latest()
            ->paginate(20);

        return ClientResource::collection($clients)->additional(['status' => 'success']);
    }

    public function store(StoreClientRequest $request): JsonResponse
    {
        $client = Client::create($request->validated());

        return (new ClientResource($client))
            ->additional(['status' => 'success'])
            ->response()
            ->setStatusCode(201);
    }

    public function show(string $id): JsonResponse
    {
        $client = Client::withCount('projects')->findOrFail($id);

        return (new ClientResource($client))
            ->additional(['status' => 'success'])
            ->response();
    }

    public function update(UpdateClientRequest $request, string $id): JsonResponse
    {
        $client = Client::findOrFail($id);
        $client->update($request->validated());

        return (new ClientResource($client))
            ->additional(['status' => 'success'])
            ->response();
    }

    public function destroy(string $id): JsonResponse
    {
        $client = Client::findOrFail($id);
        $client->delete();

        return response()->json([
            'message' => 'Client deleted successfully.',
            'status' => 'success',
        ]);
    }
}
