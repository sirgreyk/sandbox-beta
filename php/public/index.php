<?php

declare(strict_types=1);

require __DIR__ . '/../vendor/autoload.php';

use Sandbox\Response;
use Sandbox\Router;

$router = (new Router())
    ->get('/', fn () => new Response(200, ['message' => 'Hello from PHP']))
    ->get('/users/{id}', fn (string $id) => new Response(200, ['id' => (int) $id]))
    ->post('/echo', fn () => new Response(201, json_decode(file_get_contents('php://input'), true) ?? []));

$router
    ->dispatch($_SERVER['REQUEST_METHOD'], $_SERVER['REQUEST_URI'])
    ->send();
