<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rupu_transfers', function (Blueprint $table) {

            $table->id();

            $table->date('date');

            $table->foreignId('party_id')
                ->constrained('parties')
                ->cascadeOnDelete();

            $table->decimal('total_gross', 12, 3)->default(0);

            $table->decimal('total_fine', 12, 3)->default(0);

            $table->text('narration')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rupu_transfers');
    }
};