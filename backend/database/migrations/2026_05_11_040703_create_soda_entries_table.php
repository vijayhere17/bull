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
        Schema::create('soda_entries', function (Blueprint $table) {
    $table->id();

    $table->string('ref_no')->unique();

    $table->date('date');

    $table->string('party_name');

    $table->string('item_name');

    $table->decimal('quantity', 12, 3);

    $table->decimal('rate', 15, 2);

    $table->decimal('total', 15, 2);

    $table->enum('mode', ['cash', 'bank']);

    $table->string('reference')->nullable();

    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('soda_entries');
    }
};
