package usecase

import (
	"context"
	"errors"
	"strings"

	"pinterest-core/internal/domain"
	repository "pinterest-core/internal/repository"
)

type UserUsecase struct {
	Repo repository.UserRepository
}

func NewUserUsecase(repo repository.UserRepository) *UserUsecase {
	return &UserUsecase{Repo: repo}
}

func (u *UserUsecase) List(ctx context.Context) ([]domain.User, error) {
	return u.Repo.ListUsers(ctx)
}

func (u *UserUsecase) GetByID(ctx context.Context, id int64) (*domain.User, error) {
	return u.Repo.GetUserByID(ctx, id)
}

func (u *UserUsecase) GetProfile(ctx context.Context, id int64, currentUserID *int64) (*domain.UserProfile, error) {
	user, err := u.Repo.GetUserByID(ctx, id)
	if err != nil {
		return nil, err
	}

	pinsCount, err := u.Repo.GetPinsCount(ctx, id)
	if err != nil {
		return nil, err
	}

	followersCount, err := u.Repo.GetFollowersCount(ctx, id)
	if err != nil {
		return nil, err
	}

	followingCount, err := u.Repo.GetFollowingCount(ctx, id)
	if err != nil {
		return nil, err
	}
	//TODO: оптимизировать и сделать 1 запрос к бд вместо 4 последовательных

	var isFollowing bool
	var isCurrentUser bool
	if currentUserID != nil {
		if *currentUserID != id {
			isFollowing, err = u.Repo.IsFollowing(ctx, *currentUserID, id)
			isCurrentUser = false
			if err != nil {
				return nil, err
			}
		} else {
			isCurrentUser = true;
		};
	};

	// fmt.Println(*currentUserID, user.ID, *currentUserID == user.ID)

	return &domain.UserProfile{
		ID:             user.ID,
		Email:          user.Email,
		DisplayName:    user.DisplayName,
		AvatarURL:      user.AvatarURL,
		CreatedAt:      user.CreatedAt,
		Bio:            user.Bio,
		PinsCount:      pinsCount,
		FollowersCount: followersCount,
		FollowingCount: followingCount,
		IsFollowing:    isFollowing,
		IsCurrentUser:  isCurrentUser,
		Permissions: domain.Permissions{
			CanEdit: isCurrentUser,
		},
	}, nil
}

func (u *UserUsecase) Follow(ctx context.Context, followerID, followingID int64) error {
	if followerID == followingID {
		return errors.New("cannot follow yourself")
	}
	return u.Repo.Follow(ctx, followerID, followingID)
}

func (u *UserUsecase) Unfollow(ctx context.Context, followerID, followingID int64) error {
	return u.Repo.Unfollow(ctx, followerID, followingID)
}

func (u *UserUsecase) Create(ctx context.Context, email, display_name, avatar_url string) (*domain.User, error) {
		email = strings.TrimSpace(email)
		display_name = strings.TrimSpace(display_name)
		avatar_url = strings.TrimSpace(avatar_url)

		if email == "" {
			return nil, errors.New("title is required")
		}

		if display_name == "" {
			return nil, errors.New("display_name is required")
		}

		if avatar_url == "" {
			return nil, errors.New("avatar_url is required")
		}

		user := &domain.User{
			Email: email,
			DisplayName: display_name,
			AvatarURL: avatar_url,
		}

		err := u.Repo.CreateUser(ctx, user)

		if err != nil {
			return nil, err
		}

		return user, nil
}
