<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rupu_items', function (Blueprint $table) {

            $table->id();

            $table->foreignId('rupu_id')
                ->constrained('rupus')
                ->cascadeOnDelete();

            $table->decimal('gross', 12, 3)->default(0);

            $table->decimal('touch', 12, 3)->default(0);

            $table->decimal('fine', 12, 3)->default(0);

            $table->decimal('fine_after_badlo', 12, 3)->default(0);

            $table->text('narration')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rupu_items');
    }
};