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
        Schema::create('rani_transfers', function (Blueprint $table) {

            $table->id();

            // Transfer Date
            $table->date('date');

            // Transfer To Party
            $table->unsignedBigInteger('party_id');

            // Narration
            $table->text('narration')->nullable();

            // Totals
            $table->decimal('total_gross', 15, 3)
                ->default(0);

            $table->decimal('total_fine', 15, 3)
                ->default(0);

            $table->timestamps();

            // FK
            $table->foreign('party_id')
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
        Schema::dropIfExists('rani_transfers');
    }
};