# ML model evaluation

Selection uses F1, then PR-AUC and ROC-AUC as tie-breakers.

## Cost overrun

Selected production model: **random_forest**

| Model | Accuracy | Precision | Recall | F1 | ROC-AUC | PR-AUC |
|---|---:|---:|---:|---:|---:|---:|
| logistic | 0.8023 | 0.6137 | 0.7787 | 0.6864 | 0.8822 | 0.7729 |
| random_forest | 0.8358 | 0.7135 | 0.6835 | 0.6981 | 0.8824 | 0.7816 |

## Time overrun

Selected production model: **random_forest**

| Model | Accuracy | Precision | Recall | F1 | ROC-AUC | PR-AUC |
|---|---:|---:|---:|---:|---:|---:|
| logistic | 0.8861 | 0.9623 | 0.8905 | 0.9250 | 0.9367 | 0.9770 |
| random_forest | 0.9051 | 0.9325 | 0.9483 | 0.9403 | 0.9553 | 0.9871 |
