<?php

declare(strict_types=1);

namespace Sandbox;

final class Response
{
    public function __construct(
        public readonly int $status,
        public readonly array $body = [],
    ) {}

    public function send(): void
    {
        http_response_code($this->status);
        header('Content-Type: application/json');
        echo json_encode($this->body, JSON_PRETTY_PRINT);
    }
}
