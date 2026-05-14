<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rani_transfer_items', function (Blueprint $table) {

            $table->id();

            // Header ID
            $table->unsignedBigInteger('rani_transfer_id');

            // Original Rani
            $table->unsignedBigInteger('rani_id');

            // Original Party
            $table->unsignedBigInteger('from_party_id');

            // Transfer Party
            $table->unsignedBigInteger('to_party_id');

            // Values
            $table->decimal('gross', 15, 3)
                ->default(0);

            // Original
            $table->decimal('actual_touch', 15, 3)
                ->default(0);

            $table->decimal('actual_fine', 15, 3)
                ->default(0);

            // Changed
            $table->decimal('changed_touch', 15, 3)
                ->default(0);

            $table->decimal('changed_fine', 15, 3)
                ->default(0);

            // Narration
            $table->text('narration')->nullable();

            $table->timestamps();

            // FK
            $table->foreign('rani_transfer_id')
                ->references('id')
                ->on('rani_transfers')
                ->onDelete('cascade');

            $table->foreign('rani_id')
                ->references('id')
                ->on('ranis')
                ->onDelete('cascade');

            $table->foreign('from_party_id')
                ->references('id')
                ->on('parties')
                ->onDelete('cascade');

            $table->foreign('to_party_id')
                ->references('id')
                ->on('parties')
                ->onDelete('cascade');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rani_transfer_items');
    }
};