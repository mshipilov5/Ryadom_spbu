package submissions

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
)

var ErrInvalidArticleTags = errors.New("unknown article tag")

func replaceArticleTags(ctx context.Context, tx *sql.Tx, id string, slugs []string) error {
	if slugs == nil {
		return nil
	}
	if _, err := tx.ExecContext(ctx, "DELETE FROM article_submission_tags WHERE submission_id = $1::uuid", id); err != nil {
		return err
	}
	payload, err := json.Marshal(slugs)
	if err != nil {
		return err
	}
	result, err := tx.ExecContext(ctx, `
		INSERT INTO article_submission_tags (submission_id, tag_id)
		SELECT $1::uuid, id FROM material_tags
		WHERE slug IN (SELECT jsonb_array_elements_text($2::jsonb))`, id, string(payload))
	if err != nil {
		return err
	}
	count, err := result.RowsAffected()
	if err != nil {
		return err
	}
	if count != int64(len(slugs)) {
		return ErrInvalidArticleTags
	}
	return nil
}

func publishArticleTags(ctx context.Context, tx *sql.Tx, id string, materialID int64) error {
	if _, err := tx.ExecContext(ctx, "DELETE FROM material_tag_links WHERE material_id = $1", materialID); err != nil {
		return err
	}
	_, err := tx.ExecContext(ctx, `
		INSERT INTO material_tag_links (material_id, tag_id)
		SELECT $2, tag_id FROM article_submission_tags WHERE submission_id = $1::uuid`, id, materialID)
	return err
}
