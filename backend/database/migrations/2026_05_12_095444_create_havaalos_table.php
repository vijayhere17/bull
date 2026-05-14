<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('havaalos', function (Blueprint $table) {

            $table->id();

            $table->string('ref_no');

            $table->date('date');

            $table->unsignedBigInteger('party_id');

            $table->text('description')->nullable();

            $table->decimal('amount', 15, 2);

            $table->timestamps();

        });
    }

    public function down(): void
    {
        Schema::dropIfExists('havaalos');
    }
};