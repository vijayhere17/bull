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
    Schema::table('bank_contras', function (Blueprint $table) {

        $table->unsignedBigInteger('from_bank_id')->nullable();

        $table->unsignedBigInteger('to_bank_id')->nullable();

        $table->dropColumn('from_account');

        $table->dropColumn('to_account');
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
