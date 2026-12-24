class ChangeCharacterColumnsFromIntegerToFloat < ActiveRecord::Migration[8.1]
  def change
    change_column :characters, :xStart, :float
    change_column :characters, :xEnd, :float
    change_column :characters, :yStart, :float
    change_column :characters, :yEnd, :float
  end
end
