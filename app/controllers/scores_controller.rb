class ScoresController < ApplicationController
  def index
    highscores = Score.order(time: :asc).limit(5)
    render json: highscores
  end

  def create
    score = Score.create(score_params)
  end

  private
  def score_params
    params.permit(:name, :time)
  end
end
